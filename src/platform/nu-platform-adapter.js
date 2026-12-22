/* N.U Platform Adapter Contract — implement separately for browser and native hosts. */
(function(root){"use strict";
class NUPlatformAdapter{
 constructor(){this.kind="abstract";}
 getCapabilities(){throw Error("getCapabilities() must be implemented by the host");}
 async loadLocalAsset(_path){throw Error("loadLocalAsset() must be implemented by the host");}
 async readSave(_slot){throw Error("readSave() must be implemented by the host");}
 async writeSave(_slot,_data){throw Error("writeSave() must be implemented by the host");}
 async requestXR(){throw Error("requestXR() must be implemented by the host");}
 createRenderer(){throw Error("createRenderer() must be implemented by the host");}
 createAudio(){throw Error("createAudio() must be implemented by the host");}
 subscribeInput(_callback){throw Error("subscribeInput() must be implemented by the host");}
}
class NUPlatformBridge{
 constructor(adapter){if(!adapter)throw Error("A host adapter is required");this.adapter=adapter;}
 capabilities(){return this.adapter.getCapabilities();}
}
root.NUPlatformAdapter=NUPlatformAdapter;root.NUPlatformBridge=NUPlatformBridge;
})(typeof globalThis!=="undefined"?globalThis:this);
