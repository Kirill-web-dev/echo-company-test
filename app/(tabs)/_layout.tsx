import Sidebar from "@/components/Sidebar";
import { NativeTabs, Icon, Label } from "expo-router/unstable-native-tabs";

export default function TabsLayout() {
  return (
    <>
      <Sidebar />
      <NativeTabs backgroundColor={"white"} tintColor={"blue"} indicatorColor={"#0000ff20"}>
        <NativeTabs.Trigger name="map">
          <Label>Карта</Label>
          <Icon drawable="ic_dialog_map" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="profile">
          <Label>Профиль</Label>
          <Icon androidSrc={require("../../assets/icons/account_circle.svg")} />
        </NativeTabs.Trigger>
      </NativeTabs>
    </>
  );
}
