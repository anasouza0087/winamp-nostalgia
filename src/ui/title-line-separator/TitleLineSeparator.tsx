import "./styles"

interface ITitleLineSeparator {
  title: string
}

export const TitleLineSeparator = ({ title }: ITitleLineSeparator) => {
  return (
    <div className="container-separator">
      <hr className="line-separator" />
      <h3 className="title-separator">{title}</h3>
      <hr className="line-separator" />
    </div>
  )
}
