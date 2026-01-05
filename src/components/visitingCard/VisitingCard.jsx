import React from 'react'
import './VisitingCard.css'
import CardTemplate from './cardTemplate/CardTemplate'
export default function VisitingCard() {
  let url = "https://fastly.picsum.photos/id/27/3264/1836.jpg?hmac=p3BVIgKKQpHhfGRRCbsi2MCAzw8mWBCayBsKxxtWO8g";
  return (
    <div>
      <h1>Visiting Card</h1>
      <CardTemplate username="Ramu" address="Hyderabad" phoneNumber="+91 7894561300" email="asdf@gmail.com" imageUrl={url}>
      <h3><strong style={{"color": "red"}}>Id: </strong>ASDF13J</h3>
      <p><strong>Role: </strong>SDE-1 </p>
      </CardTemplate>
    </div>
  )
}
