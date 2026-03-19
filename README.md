# Hello Teacher, This project fetch data via Prisma

I have create Link to navigate between those page
for server and client data fetching.
I have only create 2 route handlers.
One for get all products and the other for get by id



### Install Dep

```shell
pnpm i
```

### Database connection

```dotenv
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```

### Migrate DB

```shell
    pnpm dlx prisma migrate dev
```

### Generate

```shell
    pnpm dlx prisma generate
```

### Db seed

```shell
    pnpm dlx prisma db seed
```
