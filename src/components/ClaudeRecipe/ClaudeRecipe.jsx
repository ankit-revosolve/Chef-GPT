import ReactMarkdown from "react-markdown"
import "./ClaudeRecipe.css"

export default function ClaudeRecipe({recipe}) {
    return (
        <section className="recipe__container">
           <ReactMarkdown>
            {recipe}
            </ReactMarkdown>
        </section>
    )
}