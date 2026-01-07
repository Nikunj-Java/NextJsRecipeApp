let likeCount= 0;

export async function POST(){
    likeCount ++;
    return Response.json({likes: likeCount});
}