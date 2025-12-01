import CoffeeForm from "./components/CoffeeForm"
import Hero from "./components/Hero"
import Layout from "./components/Layout"
import Stats from "./components/Stats"
import History from "./components/History"
import { useAuth } from "./context/Authcontext"

function App() {
  const {globalUser, globalData, isloading} = useAuth()
  const isAuthenticated = globalUser
  const isData = globalData && !!Object.keys(globalData || {}).length

  const authenticatedContent = (
    <>
      <Stats />
      <History />
    </>
  )
  return (
     <Layout>
     <Hero />
    <CoffeeForm isAuthenticated = {isAuthenticated}/>
    {(isAuthenticated && isloading) && (
        <p>Loading data...</p>
      )}
    {(isAuthenticated && isData) && (authenticatedContent)}
    </Layout>
  )
}

export default App
