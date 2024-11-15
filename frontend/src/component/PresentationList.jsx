import React from 'react';
import { Link } from 'react-router-dom';

function PresentationList( {store} ) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {store?.presentations?.map((presentation, index) => (
        <Link 
          key={presentation.id} 
          to={`/presentation/${presentation.id}`} 
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div key={index} className="bg-white shadow rounded-lg min-w-[100px] min-h-[50px] w-auto max-w-[250px]">
            {presentation.thumbnail && (
              <img
                src={presentation.thumbnail}
                alt={`thumbnail for presentation: ${presentation.name}`}
                className="h-48 w-full"
              />
            )}
            <div className="p-4">
              <h3 className="text-lg font-semibold mt-2">{presentation.name}</h3>
              <p className="text-sm text-gray-700 break-words">{presentation.description}</p>
              <p>Slides: {presentation.slides ? presentation.slides.length : 0}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )  
}

export default PresentationList