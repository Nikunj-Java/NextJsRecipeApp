import bcryptjs from 'bcryptjs';
const users = [];

export async function POST(request) {
  const {email,password} = await request.json();

  //check if user already exists
    const userExists = users.find(u => u.email === email);
    if(userExists){
        return Response.json({message: 'User already exists'}, {status: 400});
    }

    //hash password
    const hashedPassword = await bcryptjs.hash(password, 10);
    //store user
    users.push({email, password: hashedPassword});

    return Response.json({message: 'User registered successfully'}, {status: 201});
}