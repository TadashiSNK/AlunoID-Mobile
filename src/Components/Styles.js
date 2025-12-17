import { StyleSheet, Dimensions } from "react-native";


const { height, width } = Dimensions.get("screen")


export const css = StyleSheet.create({
    FlexCenter:{
        alignItems: "center",
        justifyContent: "center",
    },
    safeArea:{
        backgroundColor: "pink",
        width: width,
        height: height,
    },
    quadrado:{
        backgroundColor: "orange",
        height: 100,
        width: "60%",
        height: 370,
        borderRadius: 15,
    },
    input:{
        textAlign: "center",
        width: "80%",
        borderBottomWidth: 1,
        borderColor: "black",
        margin: 13,
    },
    botao:{
        fontWeight: "bold",
        height: 30,
        backgroundColor: "#f5f5f5",
        borderRadius: 15,
        borderWidth: 2,
        borderColor: "rgba(53, 53, 53, 1)00ff"
    },
})