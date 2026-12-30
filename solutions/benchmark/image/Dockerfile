FROM mcr.microsoft.com/playwright:v1.64.1-noble
COPY claude omp /usr/local/bin/
# A newer version of Yarn, for the one in workspace/package.json, needs its own address and checksum here.
# Yarn is the first file of the archive. gunzip unpacks only that one, and says so with exit code 2.
RUN set -e; curl -fsSLo /tmp/yarn.zip https://github.com/yarnpkg/zpm/releases/download/v6.0.0-rc.25/yarn-x86_64-unknown-linux-musl.zip; \
  echo "b2e3144884f33e20c25a7ecb8eabebe584ec3f7fed76166e9cc6753053524819  /tmp/yarn.zip" | sha256sum --check; \
  gunzip < /tmp/yarn.zip > /usr/local/bin/yarn || [ $? = 2 ]; \
  chmod +x /usr/local/bin/yarn
COPY workspace /work/tests-project
RUN cd /work/tests-project && yarn install --immutable \
 && mkdir -p /home/agent /work/app && chown -R 1000:1000 /work /home/agent
ENV HOME=/home/agent
USER 1000:1000
WORKDIR /work/tests-project
