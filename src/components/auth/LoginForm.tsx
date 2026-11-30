import { yupResolver } from "@hookform/resolvers/yup";
import { type LoginSchema } from "../../schema/userSchema";
import { loginSchema } from "../../schema/userSchema";
import { useForm } from "react-hook-form";
import { LoginService } from "../../services/LoginService";
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({ resolver: yupResolver(loginSchema) });

  async function onSubmit(values: LoginSchema) {
    console.log("woks");
    LoginService(values.password, values.email);
    navigate("/");
  }
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="w-[50%] min-w-10 max-w-200">
          <label htmlFor="email" className="text-sm text-[#666666]">
            email:
          </label>
          <input
            type="text"
            id="email"
            className="border border-[#CCC] w-full h-14 "
            {...register("email")}
          />
          <div className="h-3">
            {errors.email && (
              <p className="text-red-600"> {errors.email.message}</p>
            )}
          </div>
        </div>
        <div className="w-[50%] min-w-10 max-w-200">
          <label
            htmlFor="password"
            typeof="password"
            className="text-sm text-[#666666]"
          >
            password:
          </label>
          <input
            type="text"
            id="password"
            className="border border-[#CCC] w-full h-14 "
            {...register("password")}
          />
          <div className="h-3">
            {errors.password && (
              <p className="text-red-600"> {errors.password.message}</p>
            )}
          </div>
        </div>
        <button
          type="submit"
          className="bg-green-300 rounded px-5 py-2 cursor-pointer"
        >
          login
        </button>
      </form>
    </>
  );
}

export default LoginForm;
