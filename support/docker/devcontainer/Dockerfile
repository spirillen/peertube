FROM gitpod/workspace-postgres

# Gitpod will not rebuild PeerTube's dev image unless *some* change is made to this Dockerfile.
# To trigger a rebuild, simply increase this counter:
ENV TRIGGER_REBUILD 3

# Install PeerTube's dependencies.
# The base image ships third-party apt repos (postgres pgdg, ondrej PPAs) whose
# keys/URLs have since broken, which makes `apt-get update` fail. We don't need
# them here (ffmpeg/openssl/redis-server are in the main Ubuntu archive), so drop
# any source list referencing them before updating.
RUN sudo grep -rlE 'apt\.postgresql\.org|ondrej' /etc/apt/sources.list.d/ 2>/dev/null | sudo xargs -r rm -f; \
 sudo apt-get update -q && sudo apt-get install -qy \
 ffmpeg \
 openssl \
 redis-server
