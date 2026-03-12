const getUser = async(username) => {

    const resUser = await fetch('https://api.github.com/users/'+username)
    const user = await resUser.json()
    const resReps = await fetch(`https://api.github.com/users/${username}/repos?sort=updated`)
    const respOriginal = await  resReps.json()

    const dontShowRepos = ['OrionJor/dsmeta']

    const inNotFork = (repo) => !repo.fork
    const dontShowFilter = repo => dontShowRepos.indexOf(repo.full_name) ===  -1

    const resposta = repo => ({
        id: repo.id,
        full_name: repo.full_name,
        language: repo.language

    })


    const resp = respOriginal
            .filter(inNotFork)
            .filter(dontShowFilter)
            .map(resposta)
    return{
        resp,
        user
    }
}

export default getUser