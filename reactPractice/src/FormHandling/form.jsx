import { useForm } from "react-hook-form";

function Form() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm();

  const onSubmit = (data) => {
    alert(data.email);
    reset();
  };

  // watch is used to monitor the value of the password field so it can be compared in the validation function for confirmPassword.
  const password = watch("password");

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          className="border border-black"
          {...register("name", {
            required: "this field is required",
            // Example of minLength and maxLength
            minLength: {
              value: 5,
              message: "minimum 5 alphabets are required ",
            },
            maxLength: {
              value: 10,
              message: "maximum 10 alphabets can be used ",
            },
          })}
        />
        {/* either display error like this --> (agar is tarh sai error message show karna hai to requuired mai error message show karna hoga like done above AND agar nichai line no 50-53 ki tarh error show karna hai to required ko true rakhna hoga and nichai error mai message jo ki error aanai pai show hoga vo likhna hoga )  */}

        {/* either display error like this (MUST USE THIS TYPE OF ERROR MESSAGE TO GIVE GIVE ERRORS) */}
        {errors.name && <p>{errors.name.message}</p>}

        {/* or like this */}

        {/* include validation with required or other standard HTML validation rules */}
        <input
          className="border border-black"
          {...register("exampleRequired", { required: true })}
        />
        {/* errors will return when field validation fails  */}
        {errors.exampleRequired && (
          <p className="text-red-500">This field is required</p>
        )}

        <input
          className="border border-black"
          {...register("email", { required: "Email is required" })}
        />
        {errors.email && <p>{errors.email.message}</p>}

        {/* example of min and max */}

        <input
          className="border border-black"
          type="number"
          {...register("age", {
            required: "Age is required",
            min: {
              value: 18,
              message: "Age must be at least 18",
            },
            max: {
              value: 99,
              message: "Age must be at most 99",
            },
          })}
        />
        {errors.age && <p>{errors.age.message}</p>}

        {/* pattern */}

        <label>Email:</label>
        <input
          {...register("email", {
            required: "this field is required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
              message: "Invalid email address",
            },
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
        {/* IMP---> IF YOU ARE MAKING BUTTON TO SUBMIT A FORM THEN WRITE SUBMIT AS WRITTEN BELLOW AND IF YOU WANT BUTTON FOR NOMAL USE THE USE type="button inplace of submit  */}

        {/* Example of VALIDATE for password and confirm password */}

        {/* Validation Rules:
                 validate: value => value === password || 'Passwords do not match' checks if the value of confirmPassword matches the password field. */}
        <div>
          <label>
            Password:
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                pattern: {
                  value:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message:
                    "Password must include uppercase, lowercase, number, and special character",
                },
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              })}
            />
          </label>
          {errors.password && (
            <p className="text-red-500">{errors.password.message}</p>
          )}
        </div>
        <div>
          <label>
            Confirm Password:
            <input
              type="password"
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
            />
          </label>
          {errors.confirmPassword && (
            <p className="text-red-500">{errors.confirmPassword.message}</p>
          )}
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Form;

// FOR ANY ISSUES SEE THIS LINK https://chatgpt.com/share/b93e9c02-e444-4ad4-ac82-1008f63a0712

// use and meaning of List of FORM VALIDATION rules supported

// 1. required (use line no 14 and there are two methods for displaying required errors from line 13-20 )
// Description: Ensures that the input is not empty

// 2. min [input type should ne no. else it will not work] (line 42 )
// Description: Ensures that the input value is greater than or equal to a specified minimum value.Typically used with numeric inputs.

// 3. max [input type should ne no. else it will not work] (line 42 )
// Description: Ensures that the input value is less than or equal to a specified maximum value.Typically used with numeric inputs.

// 4.pattern (line no 60)
// Validates the input based on a regular expression pattern.

// 5. minLength (line no 19)
// Specifies the minimum length for a text field.

// 6. maxLength (line no 19)
// Specifies the maximum length for a text field.

// 7. validate
// Custom validation function to implement complex validation logic.

// FORM HANDLING features to manage forms effectively in React

// 1. Core Methohds

// register
// handleSubmit
// watch (line no 12-13)
// formState: { errors }

// 2. additional functionalities like

// reset
// setValue
// getValues
// trigger
// clearErrors

// 3 Advanced hooks

//  useFieldArray
//  useFormContext
//  useController

// 4. configuration options

// defaultValues
//  resolver
//  mode
//  reValidateMode
