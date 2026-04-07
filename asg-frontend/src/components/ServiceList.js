import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ServiceList.css";

const ServiceList = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    axios
      .get("/api/services/")
      .then((res) => setServices(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="service-list">
      {services.map((service) => (
        <div key={service.id} className="service-card">
          {service.image && (
            <img src={service.image} alt={service.title} />
          )}
          <h3>{service.title}</h3>
          <p>{service.price} €</p>
        </div>
      ))}
    </div>
  );
};

export default ServiceList;
