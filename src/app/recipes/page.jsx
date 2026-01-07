"use client";
import { useState } from "react";
import LikeButton from "../LikeButton";




export default function ReceipesPage() {

    const [likes, setLikes] = useState(10);
    const [crash, setCrash] = useState(false);

    if(crash){
        throw new Error("Failed to Load Recipes");
    }
     
    
    return(
        <div>
            <h2>Paneer Butter Masala</h2>
            <button onClick={()=> setCrash(true)}>Simulate Error</button>

            <LikeButton initialLikes={likes} setLikes={setLikes} recipeId={123} /> Likes
            <p>A rich and creamy North Indian curry made with paneer (Indian cottage cheese) cooked in a buttery tomato-based sauce, flavored with aromatic spices.</p>
               
        </div>
    )
}