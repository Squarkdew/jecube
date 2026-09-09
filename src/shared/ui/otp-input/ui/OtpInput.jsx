import React, { useEffect, useRef } from "react";
import cls from "./OtpInput.module.scss";

export default function OtpInput({
  value,
  onChange,
  onComplete,
  error = false,
  success = false,
  disabled = false,
}) {
  const inputsRef = useRef([]);

  const digits = Array.from({ length: 6 }, (_, index) => value[index] || "");

  const focusInput = (index) => {
    if (index < 0 || index > 5) return;

    inputsRef.current[index]?.focus();
    inputsRef.current[index]?.select();
  };

  const updateCode = (index, char) => {
    const next = [...digits];

    next[index] = char;

    const newValue = next.join("");

    onChange(newValue);
  };

  const handleChange = (index, event) => {
    const inputValue = event.target.value;
    const numbers = inputValue.replace(/\D/g, "");

    if (!numbers) {
      const next = [...digits];

      next[index] = "";

      onChange(next.join(""));
      return;
    }

    const next = [...digits];

    next[index] = numbers[0];

    const newValue = next.join("");

    onChange(newValue);

    const isComplete = next.every((digit) => digit !== "");

    if (isComplete) {
      onComplete?.(newValue);
      return;
    }

    if (index < 5) {
      requestAnimationFrame(() => {
        focusInput(index + 1);
      });
    }
  };

  const handleKeyDown = (index, event) => {
    if (disabled) return;

    switch (event.key) {
      case "Backspace": {
        event.preventDefault();

        if (digits[index]) {
          updateCode(index, "");

          requestAnimationFrame(() => {
            focusInput(index);
          });

          return;
        }

        if (index > 0) {
          updateCode(index - 1, "");

          requestAnimationFrame(() => {
            focusInput(index - 1);
          });
        }

        break;
      }

      case "Delete": {
        event.preventDefault();

        updateCode(index, "");

        requestAnimationFrame(() => {
          focusInput(index);
        });

        break;
      }

      case "ArrowLeft": {
        event.preventDefault();

        if (index > 0) {
          focusInput(index - 1);
        }

        break;
      }

      case "ArrowRight": {
        event.preventDefault();

        if (index < 5) {
          focusInput(index + 1);
        }

        break;
      }

      case "Home": {
        event.preventDefault();
        focusInput(0);
        break;
      }

      case "End": {
        event.preventDefault();
        focusInput(5);
        break;
      }

      default:
        break;
    }
  };

  const handlePaste = (index, event) => {
    event.preventDefault();

    const pasted = event.clipboardData.getData("text").replace(/\D/g, "");

    if (!pasted) return;

    const next = [...digits];

    pasted
      .slice(0, 6 - index)
      .split("")
      .forEach((char, offset) => {
        next[index + offset] = char;
      });

    const newValue = next.join("");

    onChange(newValue);

    const isComplete = next.every((digit) => digit !== "");

    if (isComplete) {
      onComplete?.(newValue);
      return;
    }

    const nextIndex = Math.min(index + pasted.length, 5);

    requestAnimationFrame(() => {
      focusInput(nextIndex);
    });
  };

  useEffect(() => {
    if (error) {
      requestAnimationFrame(() => {
        focusInput(5);
      });
    }
  }, [error]);

  return (
    <div
      className={`
        ${cls.otp}
        ${error ? cls.error : ""}
        ${success ? cls.success : ""}
        ${disabled ? cls.disabled : ""}
      `}
    >
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            inputsRef.current[index] = element;
          }}
          className={cls.input}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={1}
          value={digit}
          disabled={disabled}
          aria-label={`Digit ${index + 1} of 6`}
          onChange={(event) => handleChange(index, event)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => handlePaste(index, event)}
        />
      ))}
    </div>
  );
}
