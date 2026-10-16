type Enquiry = {
  name?: string, email?: string, phone?: string, postcode?: string,
  service?: string, urgency?: string, details?: string, privacy?: boolean,
  website?: string
}
const esc = (s:string) => s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c))
const validEmail = (s:string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)
export default defineEventHandler(async event => {
  const body = await readBody<Enquiry | null>(event)
  if (!body || typeof body!=='object' || Array.isArray(body)) throw createError({ statusCode: 400, statusMessage:'Invalid enquiry.' })
  // Honeypot is hidden from normal visitors. Don't reveal whether it triggered.
  if (body.website) return { ok:true }
  const clean = (v:unknown,max:number) => typeof v==='string'?v.trim().slice(0,max+1):''
  const name=clean(body.name,100),email=clean(body.email,160),phone=clean(body.phone,40)
  const postcode=clean(body.postcode,20),service=clean(body.service,100)
  const urgency=clean(body.urgency,12),details=clean(body.details,3000)
  if (name.length<2||name.length>100||!validEmail(email)||email.length>160||postcode.length<2||postcode.length>20||service.length<2||service.length>100||!['standard','soon'].includes(urgency)||details.length<10||details.length>3000||phone.length>40||body.privacy!==true) {
    throw createError({statusCode:400,statusMessage:'Please complete the required fields correctly.'})
  }
  const config=useRuntimeConfig(event)
  const {resendApiKey,contactToEmail,contactFromEmail}=config
  if(!resendApiKey||!contactToEmail||!contactFromEmail) {
    throw createError({statusCode:503,statusMessage:'Enquiries are not yet enabled. Please contact the business through its verified contact details.'})
  }
  // Email content is escaped to prevent HTML injection through customer-supplied fields.
  const html = `<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;color:#1a2421"><h1>New Hearth &amp; Flow enquiry</h1><table cellpadding="8" border="1" style="border-collapse:collapse"><tr><th align="left">Name</th><td>${esc(name)}</td></tr><tr><th align="left">Email</th><td>${esc(email)}</td></tr><tr><th align="left">Phone</th><td>${esc(phone||'Not supplied')}</td></tr><tr><th align="left">Postcode</th><td>${esc(postcode)}</td></tr><tr><th align="left">Service</th><td>${esc(service)}</td></tr><tr><th align="left">Urgency</th><td>${esc(urgency)}</td></tr></table><h2>Details</h2><p style="white-space:pre-wrap">${esc(details)}</p></body></html>`
  try {
    const response = await $fetch<{id?:string}>('https://api.resend.com/emails',{
      method:'POST',headers:{Authorization:`Bearer ${resendApiKey}`},
      body:{from:contactFromEmail,to:[contactToEmail],reply_to:email,subject:`Hearth & Flow enquiry — ${service}`,html}
    })
    if (!response?.id) throw new Error('Email provider returned no id')
    return {ok:true}
  } catch {
    console.error('Contact email provider delivery failed')
    throw createError({statusCode:502,statusMessage:'We could not deliver your enquiry at the moment. Please try again later.'})
  }
})
