# Link shortener [Nest.js & PostgreSQL]

Project for shorting links, viewing statictics of clicks' user-agents and cities

## Key features:

* Basic authorizaion(email/password) via JWT token
* Shorten links findable by slug
* Stats for link creator (user agents, cities of clicks)
* Middleware for logging all requests
* Custom decorators for User-agent, Cookies, Auth, User

## Technologies stack: 

- Nest.js
- Passport.js (@passport/jwt)
- Prisma
- PostgreSQL
- bcryptjs

## API Endpoints: 
### Log in
#### Request
```
POST /auth/login
```
#### Body
```js
{
    email: string
    password: string
}
```
#### Response 
```js
{
    accessToken: string
}
```

### Register
#### Request
```
POST /auth/register
```
#### Body
```js
{
    name: string
    email: string
    password: string
}
```
#### Response 
```js
{
    accessToken: string
}
```

### Refresh access token
#### Request
```
GET /auth/refresh
```
#### Requires authorization via Bearer token and valid `refreshToken` cookie
#### Response 
```js
{
    accessToken: string
}
```

### Log out
#### Request
```
GET /auth/logout
```
#### Requires authorization via Bearer token
#### Response 
```js
true
```

### View profile
#### Request
```
GET /users/me
```
#### Requires authorization via Bearer token
#### Response 
```js
{
    "id": string,
    "email": string,
    "name": string,
    "createdAt": Date,
    "updatedAt": Date,
    "links": {
        "id": string,
        "originalUrl": string,
        "shortenUrl": string,
        "userId": string,
        "createdAt": Date,
        "updatedAt": Date,
        "clicks": {
            "id": string,
            "userAgent": string,
            "ip": string,
            "linkId": string,
            "createdAt": Date,
            "updatedAt": Date"
        }[]
    }[]
}
```

### Access shorten link
#### Request
```
Get /:slug
```
slug - particular shorten url
#### Redirects user to original URL

### Short link
#### Request
```
POST /links
```
#### Requires authorization via Bearer token
#### Accepts only HTTP/HTTPS protocols for shorting!
#### Body
```js
{
    url: string
}
```
#### Response 
```js
{
    "id": string,
    "originalUrl": string,
    "shortenUrl": string,
    "userId": string,
    "createdAt": Date,
    "updatedAt": Date,
    "clicks": []
}
```

### View shorten link stats
#### Request
```
GET /links/:linkId
```
linkId - id of link instance from DB (not slug)
#### Requires authorization via Bearer token
#### Response 
```js
{
    id: string
    originalUrl: string
    shortenUrl: string
    userAgents: {
        name: string
        count: number
    }[]
    cities: {
        name: string
        count: number
    }[]
    totalClicks: number
    userId: string
    createdAt: Date
    updatedAt: Date
}
```

### Delete shorten link
#### Request
```
DELETE /links/:linkId
```
linkId - id of link instance from DB (not slug)
#### Requires authorization via Bearer token
#### Response 
```js
{
    "id": string,
    "originalUrl": string,
    "shortenUrl": string,
    "userId": string,
    "createdAt": Date,
    "updatedAt": Date
}
```

## Environment variables:
| Variable name | Type | Description |
| :-------------: | ---- |:------------|
|PORT|number|Port of Nest.JS app server|
|DATABASE_URL|string|PostgreSQL URL(including protocol, username, password, host, port, database name)
|JWT_SECRET|string|Secret for JWT strategy
|JWT_ACCESS_TOKEN_TTL|string|TTL of JWT access token (**Example**: `"1h"`, `"7d"`)
|JWT_REFRESH_TOKEN_TTL|string|TTL of JWT refresh token (**Example**: `"1h"`, `"7d"`)
|COOKIE_DOMAIN|string|Property for Set-Cookie header
|HTTP_TIMEOUT|number|HTTP timeout for axios async requests (**Example**: `5000`)
|HTTP_MAX_REDIRECTS|number|HTTP max redirects for axios async requests (**Example**: `4`)
