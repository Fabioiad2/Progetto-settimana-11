import { useState } from "react"
import { Button, Form, FormControl } from "react-bootstrap"
import { Link, useNavigate } from "react-router"

function Sidebar() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useState('')
  const onSubmit = (e)=>{
    e.preventDefault()
    navigate(`search/${searchParams}`)
  }
  return <div>
    <h1>SpotiFake</h1>
    <Link to={'preferiti'}>Preferiti</Link>
    <Form onSubmit={onSubmit}>
    <FormControl onChange={(e)=>setSearchParams(e.target.value)}/>
      <Button type="submit">Cerca</Button>
    </Form>
    </div>
}

export default Sidebar