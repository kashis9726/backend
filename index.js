require('dotenv').config()
console.log("Hello, World!")
console.log("This is the index.js file.")

const express = require('express')
const app = express()
const port = 4000
const gitData=
{
  "login": "kashis9726",
  "id": 196890310,
  "node_id": "U_kgDOC7xOxg",
  "avatar_url": "https://avatars.githubusercontent.com/u/196890310?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/kashis9726",
  "html_url": "https://github.com/kashis9726",
  "followers_url": "https://api.github.com/users/kashis9726/followers",
  "following_url": "https://api.github.com/users/kashis9726/following{/other_user}",
  "gists_url": "https://api.github.com/users/kashis9726/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/kashis9726/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/kashis9726/subscriptions",
  "organizations_url": "https://api.github.com/users/kashis9726/orgs",
  "repos_url": "https://api.github.com/users/kashis9726/repos",
  "events_url": "https://api.github.com/users/kashis9726/events{/privacy}",
  "received_events_url": "https://api.github.com/users/kashis9726/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Kashis Makwana",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": "LDCE'27 | C | Java | Html-CSS | JavaScript | Python | PHP",
  "twitter_username": null,
  "public_repos": 12,
  "public_gists": 0,
  "followers": 1,
  "following": 0,
  "created_at": "2025-01-29T04:22:52Z",
  "updated_at": "2025-12-27T05:46:01Z"
}
app.get('/', (req, res) => {

  res.send('Hello World!')
})
app.get('/gitdata', (req, res) => {
    res.json(gitData)
  })

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
