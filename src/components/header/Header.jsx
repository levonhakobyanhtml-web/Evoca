export default function Header() {
  return (
    <header className="px-6 py-4">
      <div className="flex items-center gap-6 ml-2">
        <p className="text-purple-700 text-sm font-medium cursor-pointer">Անհատ</p>
        <p className="font-medium text-sm cursor-pointer">Բիզնես</p>
        <p className="font-medium text-sm cursor-pointer">Ակնթարթային վճարումներ</p>
        <p className="font-medium text-sm cursor-pointer">Մեր մասին</p>
        <p className="font-medium text-sm cursor-pointer">Նորություններ</p>
        <p className="font-medium text-sm cursor-pointer">Բլոգ</p>
        <p className="font-medium text-sm cursor-pointer">Կարիերա</p>
      </div>
    </header>
  )
}