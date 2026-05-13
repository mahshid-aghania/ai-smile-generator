import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

interface GenerateSmileRequest {
  photoUrl: string
  treatment: string
  name: string
  phone: string
  email: string
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateSmileRequest = await request.json()
    const { photoUrl, treatment, name, phone, email } = body

    if (!photoUrl || !treatment) {
      return NextResponse.json(
        { error: 'Missing required fields: photoUrl and treatment' },
        { status: 400 }
      )
    }

    const apiToken = process.env.REPLICATE_API_TOKEN
    if (!apiToken) {
      return NextResponse.json(
        { error: 'Replicate API token not configured' },
        { status: 500 }
      )
    }

    // Determine the prompt based on treatment type
    const treatmentPrompts: Record<string, string> = {
      veneers: 'Professional porcelain veneers on perfect white aligned teeth. Bright smile, beautiful dental work',
      whitening: 'Bright white professional teeth whitening. Sparkling clean smile, natural looking',
      implants: 'Perfect dental implant restoration. Natural looking replacement tooth, seamless smile',
      invisalign: 'Perfect straight aligned teeth. Orthodontic result, beautiful straight smile',
      bonding: 'Composite dental bonding repair. Perfect natural looking teeth restoration',
      makeover: 'Complete professional smile makeover. Perfect white teeth, beautiful aligned smile',
    }

    const prompt = treatmentPrompts[treatment] || treatmentPrompts.makeover
    const fullPrompt = `${prompt}. Professional dental photography, high quality result`

    console.log('[v0] Generating smile:')
    console.log('[v0] Treatment:', treatment)
    console.log('[v0] Photo URL:', photoUrl.substring(0, 60) + '...')

    // Call Replicate API using instruct-pix2pix - proven model for guided image editing
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        Authorization: `Token ${apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        version: 'c7d36967c90d7cfbc3c4b2dc339d965b06314f51b7e1209e46842f7dbb752',
        input: {
          image: photoUrl,
          prompt: fullPrompt,
          guidance_scale: 7.5,
          image_guidance_scale: 1.5,
          num_inference_steps: 50,
        },
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('[v0] Replicate API error - Status:', response.status)
      console.error('[v0] Replicate API error - Response:', errorText)
      try {
        const errorJson = JSON.parse(errorText)
        console.error('[v0] Replicate error detail:', errorJson)
      } catch {
        // Response wasn't JSON
      }
      return NextResponse.json(
        { error: 'Failed to generate smile preview' },
        { status: 500 }
      )
    }

    const prediction = await response.json()

    // Poll for completion
    let completed = false
    let result = prediction
    let attempts = 0
    const maxAttempts = 60 // 5 minutes with 5-second intervals

    while (!completed && attempts < maxAttempts) {
      if (result.status === 'succeeded') {
        completed = true
        break
      }

      if (result.status === 'failed') {
        console.error('[v0] Replicate prediction failed:', result.error)
        return NextResponse.json(
          { error: 'Smile generation failed. Please try again.' },
          { status: 500 }
        )
      }

      // Wait before polling again
      await new Promise((resolve) => setTimeout(resolve, 5000))
      attempts++

      const pollResponse = await fetch(
        `https://api.replicate.com/v1/predictions/${result.id}`,
        {
          headers: {
            Authorization: `Token ${apiToken}`,
          },
        }
      )

      if (!pollResponse.ok) {
        return NextResponse.json(
          { error: 'Failed to check generation status' },
          { status: 500 }
        )
      }

      result = await pollResponse.json()
    }

    if (!completed) {
      return NextResponse.json(
        { error: 'Smile generation timed out. Please try again.' },
        { status: 500 }
      )
    }

    // Return the generated image URL
    return NextResponse.json({
      success: true,
      imageUrl: result.output?.[0] || result.output,
      treatment,
      userInfo: { name, phone, email },
    })
  } catch (error) {
    console.error('[v0] Generate smile error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
