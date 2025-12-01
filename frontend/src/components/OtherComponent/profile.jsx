export default function Profile(){
    const userInfo = JSON.parse(localStorage.getItem("userState"))
    console.log(userInfo.role)
    return(<div className="min-h-screen w-full flex flex-col justify-center items-center">
        <img src='/image/boy.png' alt='img' className="h-32 w-32 rounded-full" />
        <div className="text-lg font-medium">{userInfo.username}</div>
        <div className="font-medium">{userInfo.role}</div>
    </div>)
}