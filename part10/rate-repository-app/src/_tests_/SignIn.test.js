import React from "react";
import {
  render,
  fireEvent,
  waitFor,
} from "@testing-library/react-native";

import { SignInContainer } from "../components/SignIn";

describe("SignIn", () => {
  describe("SignInContainer", () => {
    it("calls onSubmit function with correct arguments when a valid form is submitted", async () => {
      const onSubmit = jest.fn();

      const { getByTestId } = await render(
        <SignInContainer onSubmit={onSubmit} />
      );

      await fireEvent.changeText(
        getByTestId("usernameField"),
        "kalle"
      );

      await fireEvent.changeText(
        getByTestId("passwordField"),
        "password"
      );

      await fireEvent.press(
        getByTestId("submitButton")
      );

      await waitFor(() => {
        expect(onSubmit).toHaveBeenCalledTimes(1);

        expect(onSubmit).toHaveBeenCalledWith(
          {
            username: "kalle",
            password: "password",
          },
          expect.anything()
        );
      });
    });
  });
});