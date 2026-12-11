export default function AppPromo() {
  return (
    <>
      <p className="text-4xl font-bold mt-[100px] ml-[100px]">Հաշվիչներ</p>
      <div className=" bg-[#f5f5f5] w-[1000px] h-[400px] ml-[100px] mt-6 rounded-xl">
  <input
    type="number"
    placeholder="Վարկի գումար"
    className="mt-[50px] ml-[20px] w-[300px] h-[50px] px-4 bg-white border border-black rounded-lg outline-none focus:border-purple-700"
  />
  <input
    type="number"
    placeholder="Տարեկան տոկոսադրույք"
    className="absolute mt-[200px] ml-[-300px] w-[300px] h-[50px] px-4 bg-white border border-black rounded-lg outline-none focus:border-purple-700"
  />
    <input
    type="number"
    placeholder="Ժամկետ"
    className="mt-[50px] ml-[50px] w-[500px] h-[50px] px-4 bg-white border border-black rounded-lg outline-none focus:border-purple-700"
  />
    <input
    type="radio"
    className="accent-[purple] absolute mt-[200px] ml-[-500px] w-[50px] h-[50px] px-4 bg-white border border-black rounded-lg outline-none focus:border-purple-700"
  />
  <p className="ml-[450px] mt-[110px] font-bold text-l">Զսպանակաձև</p>
    <input
    type="radio"
    className="accent-[purple] mt-[-50px] ml-[700px] w-[50px] h-[50px] px-4  bg-white border border-black rounded-lg outline-none focus:border-purple-700"
  />
  <p className="ml-[800px] mt-[-50px] font-bold text-l">Անուիտետ</p>
</div>
    </>
  )
}