import { StatusBar } from 'expo-status-bar';
import { Image, Text, TextInput, View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './css/style';
import FormField from './components/FormField';
import Button from './components/Button';
import { Link } from 'expo-router';
import ButtonArea from './components/ButtonArea';

export default function Login() {
  return (
    <View style={styles.container}>
        <Image source={require("../assets/sesisenai.png")} style={styles.imagem}/>
        <View style={styles.main}>
          <FormField placeholder={'Insira seu e-mail'} label={'E-mail'} secure={false}></FormField>
          
          <FormField placeholder={'Insira sua senha'} label={'Senha'} secure={true}></FormField>

          <View style={styles.links}>
            <Link href={"/cadastro"} style={styles.linksTexto}>cadastrar</Link>
            <Link href={"/esqueceuSenha"} style={styles.linksTexto}>esqueci a senha</Link>
          </View>
        </View>

        <ButtonArea text={'Entrar'} href='/dashboard'/>

        <StatusBar style="auto"></StatusBar>
    </View>
  );
}