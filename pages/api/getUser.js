import getUser from '../api/getUser.js'

const apiGetUser = async(req, res) => {

    const data = await getUser('orionjor')

    req.send(data)

}


export default apiGetUser