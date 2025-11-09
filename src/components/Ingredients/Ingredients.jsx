import "./Ingredients.css"

function Ingredients({ ingredients, getRecipe }) {
  return (
    <section className="ingredients">
      <h1 className="ingredients__title">
        Ingredients on hand:
      </h1>
      {ingredients.length < 4 && <p className="item__warning">Add {4 - ingredients.length } more ingredients</p>}
      <ul className='list'>
        {ingredients.map((ingredient, index) => {
          return <li className='list__items' key={index}>{ingredient}</li>
        })}
      </ul>
      {ingredients.length > 3 && <section className="ready__info">
        <div className="left">
          <p className="heading">Ready for a recipe ?</p>
          <p className="sub__heading">Generate a recipe from your list od ingredients.</p>
        </div>
        <div className="right">
          <button onClick={getRecipe} className="btn">Get a recipe</button>
        </div>
      </section>
  } 
    </section>
  )
}

export default Ingredients