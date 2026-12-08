import { forwardRef, useImperativeHandle, useState } from 'react'

const Togglable = forwardRef(({ buttonLabel, children }, ref) => {
  const [visible, setVisible] = useState(false)

  useImperativeHandle(ref, () => ({
    toggleVisibility: () => setVisible((current) => !current),
  }), [])

  return visible ? (
    <div>
      {children}
      <button type="button" onClick={() => setVisible(false)}>cancel</button>
    </div>
  ) : (
    <button type="button" onClick={() => setVisible(true)}>{buttonLabel}</button>
  )
})

Togglable.displayName = 'Togglable'

export default Togglable
