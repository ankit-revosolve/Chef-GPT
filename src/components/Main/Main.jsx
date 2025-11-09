import { useState } from "react"
import Ingredients from "../Ingredients/Ingredients"
import ClaudeRecipe from "../ClaudeRecipe/ClaudeRecipe"
import { getRecipeFromChatGPT } from "../../ai"
import "./Main.css"

function Main() {
  const [ingredients, setIngredients] = useState([])
  const [recipe, setRecipe] = useState("")

  function addIngredient(formData) {
    const inputVal =  formData.get("input")
    if(inputVal.length !=0){
      setIngredients(prev => [...prev,inputVal])
    }
    else{
      alert("Please Enter an ingredient")
    }
  }

  async function getRecipe(){
    const recipeMarkdown = await getRecipeFromChatGPT(ingredients) 
    setRecipe(recipeMarkdown)
  }

  return (
    <main className="main__container">
      <form action={addIngredient} className="form__container">
        <input type="text" name="input" id="input" className="input" placeholder="e.g. oregano" />
        <button type="submit" className="submit__button">+ Add ingredient</button>
      </form>
      {
        ingredients.length != 0 && <Ingredients getRecipe={getRecipe} ingredients={ingredients} />
      }
      {getRecipe && <ClaudeRecipe recipe={recipe}/>}
    </main>
  )
}

export default Main