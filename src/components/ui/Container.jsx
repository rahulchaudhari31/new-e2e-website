export function Container({ as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag className={`mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12 ${className}`} {...props}>
      {children}
    </Tag>
  )
}

export default Container
