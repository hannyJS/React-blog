

export default function Card({title, children}) {
  return (
    <div className="bg-amber-400">
        <h3>{title}</h3>
        <div className="">
            {children}
        </div>
    </div>
  )
}
