import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: "center",
    justifyContent: "center",
    display: "flex"
  },
  main: {
    width: "95%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 90,
    marginBottom: 180
  },
  inputs: {
    width: "80%",
    marginBottom: 20
  },
  input: {
    borderColor: "#cccccc",
    borderWidth: 1,
    borderRadius: 5,
    marginTop: 10
  },
  imagem: {
    width: "80%",
    height: 40
  },
  links: {
    alignItems: "flex-end",
    width: "80%",
    gap: 15,
    marginTop: 20
  },
  linksTexto: {
    color: "#820f82",
    fontSize: 15
  },
  botao: {
    backgroundColor: "#005caa",
    color: "#ffffff",
    paddingInline: 70,
    padding: 15,
    borderRadius: 10
  },
  card: {
    width: 350,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ccc",
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },

  cardDescribe: {
    marginTop: 10,
    color: "#555",
  },

  likeButton: {
    marginTop: 15,
    backgroundColor: "#005caa",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  likeText: {
    color: "#fff",
    fontWeight: "bold",
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 20,
  },
  cardImage: {
    width: "100%",
    height: 150,
    borderRadius: 10,
    marginBottom: 15,
    marginTop: 15,
  },
  dashboardContainer: {
    flexGrow: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingBottom: 30,
  },
  img: {
    width: 300,
    height: 40,
    marginTop: 45,
  },
});

export default styles;