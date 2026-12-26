import { user } from '../../DB/Models/user.model.js'

export const signUP = async (body) => {
    const { name, email, password } = body;
    const isEmailExist = await user.findOne({ where: { email } });
    if (isEmailExist) throw new Error("Email Already Exists");
    const newUser = user.build({ name, email, password });
    await newUser.save();
    return newUser;
};

export const update = async (id, body) => {
    const userExist = await user.findByPk(id);
    if (!userExist) {
        const newUser = await user.create(body);
        return newUser;
    } else {
        userExist.set(body);
        await userExist.save({ validate: false });
        return userExist;
    }
};

export const byEmail = async (email) => {
    const userExist = await user.findOne({ where: { email } }); 
    if (!userExist) {
        throw new Error("no user found");
    }
    return userExist;
}

export const byId = async (id) => {
    const userExist = await user.findByPk(id,
        {attributes:
            {
                exclude:['role']
            }
        }); 
    if (!userExist) {
        throw new Error("no user found");
    }
    return userExist;
}