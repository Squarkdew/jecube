import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Check } from "lucide-react";
import "react-phone-number-input/style.css";

import { useAuthStore } from "@/features/auth/model/useAuthStore";

import cls from "./CheckoutView.module.scss";
import OrderSummary from "@/widgets/order-summary/ui/OrderSummary";
import { useCreateOrder } from "@/features/create-order/model/useCraeteOrder";
import Loading from "@/shared/ui/loading/Loading";
import { useNavigate } from "react-router-dom";
import PhoneInputWithCountrySelect, {
  isValidPhoneNumber,
} from "react-phone-number-input";
import { useCartStore } from "@/entities/cart/model/useCartStore";

export default function CheckoutView() {
  const [isSuccess, setIsSuccess] = useState(false);

  const user = useAuthStore((state) => state.user);
  const clearCart = useCartStore((state) => state.clear);

  const { create, isLoading, error } = useCreateOrder();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    resetField,
    clearErrors,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fulfillmentType: "DELIVERY",
      orderType: "KYRGYZSTAN",

      phone: "",

      country: "",
      city: "",
      address: "",
      apartment: "",
      postalCode: "",

      comment: "",
    },
  });

  const fulfillmentType = watch("fulfillmentType");
  const orderType = watch("orderType");

  useEffect(() => {
    if (fulfillmentType === "PICKUP" || orderType === "INTERNATIONAL") {
      resetField("country");
      resetField("city");
      resetField("address");
      resetField("apartment");
      resetField("postalCode");

      clearErrors(["country", "city", "address", "apartment", "postalCode"]);
    }
  }, [fulfillmentType, orderType, resetField, clearErrors]);

  const onSubmit = async (data) => {
    try {
      const order = await create(data);

      clearCart();
      setIsSuccess(true);
    } catch (error) {
      console.error(error);
    }
  };

  if (isSuccess) {
    return (
      <div className={cls.success}>
        <div className={cls.successIcon}>
          <Check />
        </div>

        <h1>Order received</h1>

        <p>Thank you for your order.</p>

        <p>
          We will contact you shortly to confirm your order
          {fulfillmentType === "DELIVERY"
            ? " and delivery details."
            : " and arrange your pick-up."}
        </p>

        <button
          type="button"
          onClick={() => navigate("/")}
          className={cls.successButton}
        >
          Continue shopping
        </button>
      </div>
    );
  }

  return (
    <div className={cls.checkout}>
      <div className={cls.left}>
        <form className={cls.content} onSubmit={handleSubmit(onSubmit)}>
          {/* DELIVERY / PICKUP */}
          <section className={cls.section}>
            <h2>How would you like to receive your order?</h2>

            <div className={cls.switcher}>
              <label
                className={`${cls.option} ${
                  fulfillmentType === "DELIVERY" ? cls.active : ""
                }`}
              >
                <input
                  type="radio"
                  value="DELIVERY"
                  {...register("fulfillmentType")}
                />

                <div className={cls.check}>
                  <Check />
                </div>

                <div>
                  <span className={cls.optionTitle}>
                    Deliver to your address
                  </span>

                  <span className={cls.optionDescription}>
                    We'll deliver your order to your address
                  </span>
                </div>
              </label>

              <label
                className={`${cls.option} ${
                  fulfillmentType === "PICKUP" ? cls.active : ""
                }`}
              >
                <input
                  type="radio"
                  value="PICKUP"
                  {...register("fulfillmentType")}
                />

                <div className={cls.check}>
                  <Check />
                </div>

                <div>
                  <span className={cls.optionTitle}>Pick-up in store</span>

                  <span className={cls.optionDescription}>
                    Collect your order from our store
                  </span>
                </div>
              </label>
            </div>
          </section>

          {/* DELIVERY DESTINATION */}
          {fulfillmentType === "DELIVERY" && (
            <section className={cls.section}>
              <h2>Delivery destination</h2>

              <div className={cls.destinationSwitcher}>
                <label
                  className={`${cls.destinationOption} ${
                    orderType === "KYRGYZSTAN" ? cls.destinationActive : ""
                  }`}
                >
                  <input
                    type="radio"
                    value="KYRGYZSTAN"
                    {...register("orderType")}
                  />

                  <span>Kyrgyzstan</span>
                </label>

                <label
                  className={`${cls.destinationOption} ${
                    orderType === "INTERNATIONAL" ? cls.destinationActive : ""
                  }`}
                >
                  <input
                    type="radio"
                    value="INTERNATIONAL"
                    {...register("orderType")}
                  />

                  <span>International</span>
                </label>
              </div>
            </section>
          )}

          {/* CONTACT */}
          <section className={cls.section}>
            <h2>Contact information</h2>

            <div className={cls.accountInfo}>
              <div className={cls.accountItem}>
                <span className={cls.accountLabel}>Name: </span>

                <span className={cls.accountValue}>
                  {user?.firstName} {user?.lastName}
                </span>
              </div>

              <div className={cls.accountItem}>
                <span className={cls.accountLabel}>Email: </span>

                <span className={cls.accountValue}>{user?.email}</span>
              </div>
            </div>

            <div className={cls.phoneField}>
              <div className={`${cls.field} ${errors.phone ? cls.error : ""}`}>
                <label>
                  Phone <span>*</span>
                </label>

                <Controller
                  name="phone"
                  control={control}
                  rules={{
                    required: "Phone is required",

                    validate: (value) =>
                      isValidPhoneNumber(value || "") ||
                      "Enter a valid phone number",
                  }}
                  render={({ field }) => (
                    <PhoneInputWithCountrySelect
                      {...field}
                      className={cls.phoneInput}
                      international
                      defaultCountry="KG"
                      placeholder="Enter phone number"
                      onChange={(value) => {
                        field.onChange(value);
                        clearErrors("phone");
                      }}
                    />
                  )}
                />

                {errors.phone && <small>{errors.phone.message}</small>}
              </div>
            </div>
          </section>

          {/* KYRGYZSTAN ADDRESS */}
          {fulfillmentType === "DELIVERY" && orderType === "KYRGYZSTAN" && (
            <section className={cls.section}>
              <h2>Delivery address</h2>

              <div className={cls.form}>
                {/* CITY */}
                <div className={`${cls.field} ${errors.city ? cls.error : ""}`}>
                  <label>
                    City <span>*</span>
                  </label>

                  <input
                    type="text"
                    placeholder="Bishkek"
                    {...register("city", {
                      required: "City is required",

                      onChange: () => clearErrors("city"),
                    })}
                  />

                  {errors.city && <small>{errors.city.message}</small>}
                </div>

                {/* ADDRESS */}
                <div
                  className={`${cls.field} ${errors.address ? cls.error : ""}`}
                >
                  <label>
                    Address <span>*</span>
                  </label>

                  <input
                    type="text"
                    placeholder="Street and house number"
                    {...register("address", {
                      required: "Address is required",

                      onChange: () => clearErrors("address"),
                    })}
                  />

                  {errors.address && <small>{errors.address.message}</small>}
                </div>

                {/* APARTMENT / POSTAL CODE */}
                <div className={cls.row}>
                  <div className={cls.field}>
                    <label>Apartment</label>

                    <input
                      type="text"
                      placeholder="Apartment"
                      {...register("apartment")}
                    />
                  </div>

                  {/* <div className={cls.field}>
                    <label>Postal code</label>

                    <input
                      type="text"
                      placeholder="Postal code"
                      {...register("postalCode")}
                    />
                  </div> */}
                </div>
              </div>
            </section>
          )}

          {/* INTERNATIONAL NOTICE */}
          {fulfillmentType === "DELIVERY" && orderType === "INTERNATIONAL" && (
            <section className={cls.section}>
              <div className={cls.internationalNotice}>
                <div className={cls.noticeTitle}>International delivery</div>

                <p>
                  International shipping is available. After placing your order,
                  we will contact you to confirm the destination, delivery
                  method and shipping cost.
                </p>
              </div>
            </section>
          )}

          {/* COMMENT */}
          <section className={cls.section}>
            <h2>Additional information</h2>

            <div className={cls.field}>
              <label>Comment</label>

              <textarea
                placeholder="Add a comment to your order"
                {...register("comment")}
              />
            </div>
          </section>

          <div className={cls.madeToOrderNotice}>
            <div className={cls.noticeTitle}>Made to order</div>

            <p>
              Each bag is made to order. Please allow additional time for
              production before your order is ready for delivery or pick-up.
            </p>
          </div>

          <button type="submit" className={cls.submit}>
            {isLoading ? <Loading size="20px" color="#fff" /> : "Place order"}
          </button>
        </form>
      </div>

      <div className={cls.right}>
        <OrderSummary />
      </div>
    </div>
  );
}
