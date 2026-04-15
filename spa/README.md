crie um .env.production com as variáveis de ambiente

```bash
scp -q /Users/Bento/Projetos/owl/spa/dist/(*|.*) ubuntu@146.190.34.159:/var/www/
```

```shell
# ! /Bin /bash

NAME_DIR=build_`date +%d%b%y_%Hh%Mm`
directory=./builds

echo "descompactando o arquivo build.zip..."
unzip build.zip -d ./builds/${NAME_DIR}

# Get the oldest file in the directory
oldest_file=$(ls -t "$directory" | tail -1)
# Remove the oldest file
echo "removido $oldest_file(arquivo mais antigo) de $directory"
rm -rf "$directory/$oldest_file"

echo "copiando o conteúdo da pasta ./builds/${NAME_DIR}/build/* para pasta ./api "
cp -R -f ./builds/${NAME_DIR}/build/* ./api

echo "reiniciando os serviços PM2 \n"
pm2 restart all

echo "fim. \n"
```
