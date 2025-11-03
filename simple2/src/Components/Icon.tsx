import './Cell.css'

interface IconProps {
  value: string,
}

function Icon({ value }: IconProps) {
  return (
    <>
      {value == 'x' && (<i className="fa fa-times"></i>)}
      {value == 'o' && (<i className="fa fa-circle-o"></i>)}
    </>
  )
}

export default Icon
