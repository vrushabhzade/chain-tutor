// Note: Pinata API keys should be in .env
// VITE_PINATA_API_KEY
// VITE_PINATA_SECRET_KEY

export const ipfsService = {
    /**
     * Upload file to IPFS via Pinata
     * @param {File} file - File object to upload
     * @returns {Promise<string>} - IPFS hash (CID)
     */
    async uploadFile(file) {
        // Mock implementation for development without keys
        console.log('Mock uploading file to IPFS:', file.name);

        return new Promise((resolve) => {
            setTimeout(() => {
                // Return a fake IPFS hash
                resolve(`Qm${Math.random().toString(36).substring(2, 15)}MockHash${Date.now()}`);
            }, 1500);
        });

        /* Real implementation:
        const formData = new FormData();
        formData.append('file', file);
    
        const metadata = JSON.stringify({
          name: file.name,
        });
        formData.append('pinataMetadata', metadata);
    
        const options = JSON.stringify({
          cidVersion: 0,
        });
        formData.append('pinataOptions', options);
    
        try {
          const res = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", formData, {
            maxBodyLength: "Infinity",
            headers: {
              'Content-Type': `multipart/form-data; boundary=${formData._boundary}`,
              'pinata_api_key': import.meta.env.VITE_PINATA_API_KEY,
              'pinata_secret_api_key': import.meta.env.VITE_PINATA_SECRET_KEY
            }
          });
          return res.data.IpfsHash;
        } catch (error) {
          console.error("Error uploading to Pinata:", error);
          throw error;
        }
        */
    },

    /**
     * Upload JSON metadata to IPFS
     */
    async uploadMetadata(metadata) {
        console.log('Mock uploading metadata:', metadata);
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(`QmMetadata${Date.now()}`);
            }, 1000);
        });
    },

    /**
     * Get IPFS URL for a hash
     */
    getIpfsUrl(hash) {
        return `https://gateway.pinata.cloud/ipfs/${hash}`;
    }
};
