import _ from "lodash";

const user = {
    id: 1,
    username: "farisa",
    email: "farisa@gmail.com",
    password: "rahasia",
    role: "admin"
};

const safeUser = _.pick(user, ["id", "username0", "email"]);
console.log(safeUser)