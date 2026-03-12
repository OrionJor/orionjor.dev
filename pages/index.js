import React from 'react'
import getUser from '../utils/getUser.js'

const Index = ({resp, user}) => {
   return( 
        <div className='container mx-auto'>
            <h1 className='text-xs'> Olá, eu sou Orion</h1>
            <h2 className='font-bold text-3x1'>Meus repositórios no GitHub</h2>
            <p>Github stats: public repos: {user.public_repos} / public_gists:{user.public_gists} / followers: {user.followers}</p>
            {resp.map(prop => {
                return (
                <div key= {prop.id} className='rounded bg-gray-200 mx-8 my-4 p-4 hover:shadow-md'>
                    <h3 className='font-bold'>{prop.full_name}</h3>
                </div>
                );
            })}
           
        </div>

   )
}

export async function getServerSideProps(context){

    const {resp, user} = await getUser('orionjor')

   
    return{
        props: {
            currentData: new Date().toString(),
            resp,
            user
        }
    }
}



export default Index