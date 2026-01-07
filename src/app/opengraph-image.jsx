import { ImageResponse } from "next/og";

export const size={
    width: 1200,
    height: 630,
}

export const contentType="image/png";
export default function RecipeOGImage(){
    return new ImageResponse(
        (
            <div style={{
                width:"100%",height:"100%",backgroundColor:"#fff7ed",
                display:"flex", flexDirection:"column",justifyContent:"center",
                padding:80
            }}>
                <h1 style={{fontSize:64, color:"#000", margin:"0 0 20px 0"}}>RecipeStack</h1>
                <p style={{fontSize:32, color:"#444", margin:0}}>Discover and Share Amazing Recipes</p>
            </div>
        )
    )
}