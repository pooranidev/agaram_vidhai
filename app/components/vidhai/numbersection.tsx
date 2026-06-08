export default function NumbersSection() {

 const stats = [
   {title:"Students Supported",value:"6400+"},
   {title:"Graduates",value:"4500+"},
   {title:"Currently Studying",value:"1700+"},
   {title:"Years Impact",value:"15+"},
 ];

 return (
  <section className="max-w-7xl mx-auto px-6">

   <div className="grid md:grid-cols-4 gap-6">

    {stats.map((item,index)=>(
      <div
       key={index}
       className="bg-white p-6 rounded-2xl shadow"
      >
        <h2 className="text-3xl font-bold text-cyan-600">
          {item.value}
        </h2>

        <p>{item.title}</p>
      </div>
    ))}

   </div>

  </section>
 )
}