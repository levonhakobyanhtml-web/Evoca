import { ChevronLeft, ChevronRight } from "lucide-react";

export default function LoansSection() {
  return(<>
      <p className="mt-[100px] text-4xl font-bold text-gray-700 ml-[40px]">Գործընկերներ</p>
      <p className="text-[18px] font-[450] mt-[100px] ml-[45px]">Դարձե՛ք Evocabank-ի Գործընկեր և եկե՛ք<br/> միասին գնանք դեպի գունեղ նոր <br/>իրականություն: Դառնալով Evoca ընտանիքի <br/>անդամ՝ Դուք մուտք կգործեք ժամանակակից <br/>և յուրահատուկ աշխարհ: Մենք մշտապես բաց<br/> ենք հետաքրքիր առաջարկների ու<br/> համագործակցությունների համար:</p>
       <button  className="absolute mt-[50px]  text-purple-700 p-[20px] whitespace-nowrap font-bold w-[200px] hover:bg-gray-400 rounded-full bg-gray-300 ml-[50px]">Մանրամասն →</button>
      <div className="mt-[-200px] ml-[500px] " >
 
        <ChevronLeft className="absolute text-purple-700 mt-[125px] ml-[170px]"></ChevronLeft>
        <img className="" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq2GnLhudXSdW7sbHSU-D6gLwzCTAhXp0RiA&s"/>
        <img className="grayscale hover:grayscale-0 transition duration-300 w-[200px] ml-[200px] mt-[-140px]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSFdGyVKSo3ITxHrC4R-uBF4JCgXev2v4QHfGNXY58Ow&s=10"/> 
        <img className="grayscale hover:grayscale-0 transition duration-300 w-[200px] ml-[400px] mt-[-80px]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeBTnlyED_QDGwmep7Gia1hYh91tceuUDInHjWv3lx&s"/> 
        <img className="grayscale hover:grayscale-0 transition duration-300 w-[150px] ml-[600px] mt-[-60px]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEQqk_P7W57maoixaZ2EVDqrtSqSvi4iBY-djFWEUTGg&s=10"/> 
        <ChevronRight className="text-purple-700 mt-[-35px]  ml-[800px]"></ChevronRight>
      </div>
      
  </>)
}