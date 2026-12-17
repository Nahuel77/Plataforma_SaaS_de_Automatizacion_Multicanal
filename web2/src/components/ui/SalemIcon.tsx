import { Image, type ImageProps } from "react-native";

type SalemIconProps = Omit<ImageProps, "source">;

export function SalemIcon(props: SalemIconProps) {
  return (
    <Image source={require("../../assets/icon/salem-icon.png")} {...props} />
  );
}
