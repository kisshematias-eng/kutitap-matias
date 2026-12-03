const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const isEmail = (value) => EMAIL_RE.test(String(value).trim())

export function validateNewsletter({ email }) {
  const errors = {}
  if (!email.trim()) errors.email = 'Please enter your email address.'
  else if (!isEmail(email)) errors.email = 'Please enter a valid email address, like name@example.com.'
  return errors
}

export function validateContact(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please tell us your name.'
  else if (values.name.trim().length < 2) errors.name = 'Your name looks a little short.'

  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!isEmail(values.email)) errors.email = 'Please enter a valid email address, like name@example.com.'

  if (!values.topic) errors.topic = 'Please choose what your message is about.'

  if (!values.message.trim()) errors.message = 'Please write a message.'
  else if (values.message.trim().length < 20)
    errors.message = 'Please give us a little more detail (at least 20 characters).'
  else if (values.message.length > 3000) errors.message = 'Please keep your message under 3,000 characters.'

  if (!values.consent) errors.consent = 'Please confirm we can use your details to reply.'
  return errors
}
