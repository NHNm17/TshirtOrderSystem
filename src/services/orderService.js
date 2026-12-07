
import { supabase } from './supabase'

export async function submitCustomerOrder({
  customer,
  quantities,
  stickerFile
}) {
  let stickerPath = null

  // 1. Upload sticker image if provided

  if (stickerFile) {
    const extension = stickerFile.name.split('.').pop().toLowerCase()

    const uniqueName = crypto.randomUUID()
    stickerPath = `incoming/${uniqueName}.${extension}`

    const { error: uploadError } = await supabase.storage
      .from('sticker-designs')
      .upload(stickerPath, stickerFile, {
        contentType: stickerFile.type,
        upsert: false
      })

    if (uploadError) {
      throw new Error(
        'Sticker upload failed: ' + uploadError.message
      )
    }
  }

  // 2. Convert quantity object into order items

  const items = Object.entries(quantities)
    .map(([key, quantity]) => {
      const [colour_name, size] = key.split('__')

      return {
        colour_name,
        size,
        quantity: Number(quantity)
      }
    })
    .filter((item) => item.quantity > 0)

  if (!items.length) {
    throw new Error('Please enter at least one T-shirt quantity.')
  }

  // 3. Submit order through Supabase RPC

  const { data, error } = await supabase.rpc('submit_order', {
    p_customer_name: customer.customer_name.trim(),
    p_whatsapp_number: customer.whatsapp_number.trim(),
    p_delivery_address: customer.delivery_address.trim(),
    p_items: items,
    p_sticker_path: stickerPath
  })

  if (error) {
    throw new Error('Order submission failed: ' + error.message)
  }

  if (!data?.success) {
    throw new Error('The order could not be submitted.')
  }

  return data
}
