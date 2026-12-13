export default function News() {
  return (
    <>
       <div className="mt-[250px] bg-[#f0f7fe] w-[100%] h-[500px] rounded-tr-[100px] " >
          <p className=" absolute font-bold text-[35px] mt-[50px] ml-[50px]"> Վերջին նորությունները</p>           
          <button className=" absolute bg-[#dfdef4] h-[40px] w-[300px] font-medium text-purple-700 text-[20px] rounded-full mt-[60px] ml-[1000px]">Բոլոր նորությունները</button>           
          <img className="absolute mt-[200px] w-[400px] ml-[50px] rounded-[20px]" src="https://www.evoca.am/images-cache/news/1/17969885898033/439x320.png"></img>
          <img className="absolute mt-[200px] w-[400px] ml-[500px] rounded-[20px]" src="https://www.evoca.am/images-cache/news/1/17961257371195/439x320.png"></img>
          <img className="absolute mt-[200px] w-[400px] ml-[950px] rounded-[20px]" src="https://www.evoca.am/images-cache/news/1/17956961881212/439x320.png"></img>
        </div>
      
    </>
  )
}