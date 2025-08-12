import {useNavigate} from 'react-router-dom'

export default function Register() {
    const navigate = useNavigate()
  return (
    <div>
      <h1>Register-Page</h1>
      <button onClick={()=>navigate('/login')}>register</button>
    </div>
  )
}



