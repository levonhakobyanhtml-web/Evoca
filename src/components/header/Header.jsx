import {MapPin, HelpCircle, Globe, Search, AlignRight } from "lucide-react"

export default function Header() {
  return (
    <header className="px-6 py-4">
      <div className="flex items-center">
        <div className="flex items-center gap-5 ml-7">
          <p className="text-purple-700 text-sm font-medium cursor-pointer">Անհատ</p>
          <p className="font-medium text-sm cursor-pointer">Բիզնես</p>
          <p className="font-medium text-sm cursor-pointer">Ակնթարթային վճարումներ</p>
          <p className="font-medium text-sm cursor-pointer">Մեր մասին</p>
          <p className="font-medium text-sm cursor-pointer">Նորություններ</p>
          <p className="font-medium text-sm cursor-pointer">Բլոգ</p>
          <p className="font-medium text-sm cursor-pointer">Կարիերա</p>
        </div>

        <div className="flex items-center gap-6 ml-10">
          <div className="flex items-center gap-1 text-purple-700 text-sm font-medium cursor-pointer">
            <span>Առցան հայտեր  ↓</span>
          </div>
          <div className="flex items-center gap-1 text-purple-700 text-sm font-medium cursor-pointer">
            <span>Հետադարձ կապ  ↓</span>
          
          </div>
        </div>

        
        <div className="flex items-center gap-5 ml-10 text-black">
          <MapPin className="w-5 h-5 cursor-pointer hover:text-purple-700" />
          <HelpCircle className="w-5 h-5 cursor-pointer hover:text-purple-700" />
          <Globe className="w-5 h-5 cursor-pointer hover:text-purple-700" />
          <Search className="w-5 h-5 cursor-pointer hover:text-purple-700" />
          <AlignRight className="w-6 h-6 cursor-pointer hover:text-purple-700" />
        </div>
      </div>
      <div>
        <img className="w-60 mt-10 " src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBPRKEaKNxOGwSoG1hf6GxblNua6QZdrQxfhF3OAGA_w&s=10"></img>
 
      </div>
    </header>
  )
}