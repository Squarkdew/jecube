import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/register";
import cls from "./Form.module.scss";
import { MuiTelInput } from "mui-tel-input";
import { useState } from "react";
import Loading from "@/shared/ui/loading/Loading";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const [value, setValue] = useState("");

  const handleChange = (newValue) => {
    setValue(newValue);
  };

  const submit = async (data) => {
    try {
      setLoading(true);
      if (data.password !== data.confirmPassword) {
        setError("confirmPassword", {
          type: "manual",
          message: "Passwords do not match",
        });
        return;
      }

      const { confirmPassword, ...registerData } = data;

      await registerUser(registerData);

      navigate("/verify-email", {
        state: {
          email: data.email,
        },
      });
    } catch (error) {
      if (error.response.data.code === "EMAIL_NOT_VERIFIED") {
        navigate("/verify-email", {
          state: {
            email: data.email,
          },
        });

        return;
      } else if (error.response.data.code === "EMAIL_ALREADY_EXISTS") {
        setError("root", {
          type: "server",
          message: "An account with this email already exists",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cls.register}>
      <form onSubmit={handleSubmit(submit)}>
        <div className={cls.inputs}>
          <div className={cls.side}>
            <div
              className={`${cls.input} ${
                errors.root || errors.email ? cls.error : ""
              }`}
            >
              <span>Email</span>

              <input
                {...register("email", {
                  required: "Email is required",
                  onChange: () => clearErrors("root"),
                })}
                placeholder="Enter your email"
              />
              {errors.email && <small>{errors.email.message}</small>}
              {errors.root && <small>{errors.root.message}</small>}
            </div>
            <div
              className={`${cls.input} ${
                errors.email || errors.confirmPassword ? cls.error : ""
              }`}
            >
              <span>Password</span>
              <input
                type="password"
                {...register("password", {
                  required: "Password is required",
                  onChange: () => clearErrors("root"),
                })}
                placeholder="Enter your password"
              />
              {errors.password && <small>{errors.password.message}</small>}
            </div>
            <div
              className={`${cls.input} ${
                errors.email || errors.confirmPassword ? cls.error : ""
              }`}
            >
              <span>Confirm Password</span>
              <input
                type="password"
                {...register("confirmPassword", {
                  required: "Confirm is required",
                  onChange: () => clearErrors("root"),
                })}
                placeholder="Confirm your password"
              />
              {errors.confirmPassword && (
                <small>{errors.confirmPassword.message}</small>
              )}
            </div>
          </div>
          <div className={cls.side}>
            <div className={`${cls.input} ${errors.email ? cls.error : ""}`}>
              <span>First Name</span>
              <input
                {...register("firstName", {
                  required: "First name is required",
                  onChange: () => clearErrors("root"),
                })}
                placeholder="Enter your first name"
              />
              {errors.firstName && <small>{errors.firstName.message}</small>}
            </div>
            <div className={`${cls.input} ${errors.email ? cls.error : ""}`}>
              <span>Last Name</span>
              <input
                {...register("lastName", {
                  required: "Last name is required",
                  onChange: () => clearErrors("root"),
                })}
                placeholder="Enter your last name"
              />
              {errors.lastName && <small>{errors.lastName.message}</small>}
            </div>
            {/* <div className={cls.input}>
              <span>Phone Number</span>
              <input
                type="password"
                {...register("password")}
                placeholder="Enter your password"
              />
              <MuiTelInput value={value} onChange={handleChange} />
            </div> */}
          </div>
        </div>

        <button className={cls.button}>
          {loading ? (
            <Loading size="24px" thickness={4.6} color="#fff" />
          ) : (
            "CREATE ACCOUNT"
          )}
        </button>
      </form>
    </div>
  );
}
