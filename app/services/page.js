import ServiceList from "./ServiceList";
import ServiceListItem from "./ServiceListItem";

export default function testPage() {
  const serviceItem =['Web Development','Digital Marketing','Software Development'];
  return (
    <div>
      <h1>Our Services</h1>
      {/* <ServiceList child={serviceItem.map((service,index)=>(
        <ServiceListItem key={service} serviceName={service}/>
  ))}/> */}

  <ServiceList>
    {serviceItem.map((service,index)=>(
        <ServiceListItem key={index} serviceName={service}/>
  ))}
  </ServiceList>
  
      <p>This is a test page.</p>
    </div>
  );
}
