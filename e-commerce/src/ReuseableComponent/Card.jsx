import React from 'react'

const Card = (props) => {
    return (
        <section className="card" >
            <img height={250} src={props.imageUrl} className="card-img-top" alt="..." />
            <div className="card-body">
                <h4 className="card-title">{props.title}</h4>
                <p className="card-text">{props.description}</p>
                <a href="#" className="btn-solid theme-primary">{props.price}</a>
            </div>
        </section>
    )
}

export default Card