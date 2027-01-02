import { Link } from 'react-router'
function Card({ title , description , image , buttonText , buttonLink  }){
    return(
        <div className="bg-white border-gray-200 rounded-x1 p-6 flex flex-col items-center text-center shadow-md hover:shadow-lg transition-shadow duration-300">
            {image && (
            <img src={image} alt={title} className="w-full h-40 object-cover rounded-lg mb-4" />
            )}
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 text-gray-600 flex-1">{description}</p>
                {buttonText && (
                <Link
                    to={buttonLink}
                    className="mt-4 self-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
                >
                    {buttonText}
                </Link>)}  
        </div>
    )
}

export default Card
