export default function Logo({ size = 32 }) {
  return (
    <span className="logo">
      <img src={`${import.meta.env.BASE_URL}icons/favicon.svg`} width={size} height={size} alt="" />
      <span className="logo-text">
        도파밍<small>Do:farming</small>
      </span>
    </span>
  )
}
