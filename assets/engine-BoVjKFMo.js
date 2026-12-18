var Nn=Object.defineProperty,Sn=Object.defineProperties,An=Object.getOwnPropertyDescriptors,ie=Object.getOwnPropertySymbols,en=Object.prototype.hasOwnProperty,nn=Object.prototype.propertyIsEnumerable,ve=(n,e)=>(e=Symbol[n])?e:Symbol.for("Symbol."+n),En=Math.pow,ke=(n,e,r)=>e in n?Nn(n,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):n[e]=r,A=(n,e)=>{for(var r in e||(e={}))en.call(e,r)&&ke(n,r,e[r]);if(ie)for(var r of ie(e))nn.call(e,r)&&ke(n,r,e[r]);return n},B=(n,e)=>Sn(n,An(e)),Re=(n,e)=>{var r={};for(var t in n)en.call(n,t)&&e.indexOf(t)<0&&(r[t]=n[t]);if(n!=null&&ie)for(var t of ie(n))e.indexOf(t)<0&&nn.call(n,t)&&(r[t]=n[t]);return r},m=(n,e,r)=>ke(n,typeof e!="symbol"?e+"":e,r),d=(n,e,r)=>new Promise((t,a)=>{var s=l=>{try{i(r.next(l))}catch(c){a(c)}},o=l=>{try{i(r.throw(l))}catch(c){a(c)}},i=l=>l.done?t(l.value):Promise.resolve(l.value).then(s,o);i((r=r.apply(n,e)).next())}),K=function(n,e){this[0]=n,this[1]=e},Ae=(n,e,r)=>{var t=(o,i,l,c)=>{try{var f=r[o](i),g=(i=f.value)instanceof K,b=f.done;Promise.resolve(g?i[0]:i).then(u=>g?t(o==="return"?o:"next",i[1]?{done:u.done,value:u.value}:u,l,c):l({value:u,done:b})).catch(u=>t("throw",u,l,c))}catch(u){c(u)}},a=o=>s[o]=i=>new Promise((l,c)=>t(o,i,l,c)),s={};return r=r.apply(n,e),s[ve("asyncIterator")]=()=>s,a("next"),a("throw"),a("return"),s},tn=(n,e,r)=>(e=n[ve("asyncIterator")])?e.call(n):(n=n[ve("iterator")](),e={},r=(t,a)=>(a=n[t])&&(e[t]=s=>new Promise((o,i,l)=>(s=a.call(n,s),l=s.done,Promise.resolve(s.value).then(c=>o({value:c,done:l}),i)))),r("next"),r("return"),e),rn={maxFileSize:4*1024*1024*1024-1,shardSize:2*1024*1024*1024},sn=1179993927,an="general.alignment",Rn="split.no",on="split.count",xn="split.tensors.count",$n={0:1,1:1,2:2,3:2,4:4,5:4,6:4,7:1,10:8,11:8,12:8},ln=class extends Error{},Pn=class{constructor(n){this.bytes=n,m(this,"pos",0),m(this,"view"),this.view=new DataView(n.buffer,n.byteOffset,n.byteLength)}need(n){if(this.pos+n>this.bytes.byteLength)throw new ln}u32(){this.need(4);const n=this.view.getUint32(this.pos,!0);return this.pos+=4,n}u16(){this.need(2);const n=this.view.getUint16(this.pos,!0);return this.pos+=2,n}u64(){this.need(8);const n=Number(this.view.getBigUint64(this.pos,!0));return this.pos+=8,n}skip(n){this.need(n),this.pos+=n}str(){const n=this.u64();this.need(n);const e=new TextDecoder().decode(this.bytes.subarray(this.pos,this.pos+n));return this.pos+=n,e}skipValue(n){if(n===8)this.skip(this.u64());else if(n===9){const e=this.u32(),r=this.u64();if(e===8||e===9)for(let t=0;t<r;t++)this.skipValue(e);else this.skip(r*this.typeSize(e))}else this.skip(this.typeSize(n))}slice(n){return this.bytes.slice(n,this.pos)}typeSize(n){const e=$n[n];if(e===void 0)throw new Error(`Unknown GGUF type ${n}`);return e}},Cn=n=>{const e=new Pn(n);if(e.u32()!==sn)throw new Error("Not a GGUF file");const r=e.u32();if(r<2)throw new Error(`Unsupported GGUF version ${r}`);const t=e.u64(),a=e.u64(),s=[];let o=32,i=0,l="",c="";for(let b=0;b<a;b++){const u=e.pos,h=e.str(),x=e.u32();h===an&&x===4?o=e.u32():h===on&&x===2?i=e.u16():h==="general.architecture"&&x===8?l=e.str():h==="general.type"&&x===8?c=e.str():e.skipValue(x),s.push({key:h,raw:e.slice(u)})}const f=[];for(let b=0;b<t;b++){const u=e.pos,h=e.str(),x=e.u32();e.skip(x*8+4);const _=e.slice(u);f.push({name:h,raw:_,offset:e.u64()})}const g=Math.ceil(e.pos/o)*o;return{version:r,splitCount:i,arch:l,type:c,kvs:s,tensors:f,alignment:o,dataStart:g}},cn=n=>d(void 0,null,function*(){let e=8388608;for(;;){e=Math.min(e,n.size);const r=new Uint8Array(yield n.slice(0,e).arrayBuffer());try{return Cn(r)}catch(t){if(!(t instanceof ln)||e===n.size)throw t;e*=4}}}),Tn=n=>d(void 0,null,function*(){const e=yield cn(n);return{arch:e.arch,type:e.type,splitCount:e.splitCount,tensorNames:e.tensors.map(r=>r.name)}}),In=class{constructor(){m(this,"parts",[]),m(this,"length",0)}bytes(n){this.parts.push(n),this.length+=n.byteLength}num(n,e,r){const t=new Uint8Array(e);r(new DataView(t.buffer)),this.bytes(t)}u16(n){this.num(n,2,e=>e.setUint16(0,n,!0))}u32(n){this.num(n,4,e=>e.setUint32(0,n,!0))}i32(n){this.num(n,4,e=>e.setInt32(0,n,!0))}u64(n){this.num(n,8,e=>e.setBigUint64(0,BigInt(n),!0))}str(n){const e=new TextEncoder().encode(n);this.u64(e.byteLength),this.bytes(e)}finish(n){const e=Math.ceil(this.length/n)*n,r=new Uint8Array(e);let t=0;for(const a of this.parts)r.set(a,t),t+=a.byteLength;return r}},Fn=n=>d(void 0,null,function*(){const{maxFileSize:e,shardSize:r}=rn;if(n.size<e)return[n];const t=yield cn(n);if(t.splitCount>1)throw new Error("A shard of a split GGUF is bigger than 4GB, please split the model into smaller shards");const{tensors:a,alignment:s,dataStart:o}=t,i=n.size-o,l=[];let c=0;a.forEach((u,h)=>{const x=h+1<a.length?a[h+1].offset:i;if(x<u.offset||h===0&&u.offset!==0)throw new Error("GGUF tensors are not stored in order");(l.length===0||x-c>r)&&(l.push([]),c=u.offset),l[l.length-1].push(u)});const f=t.kvs.find(u=>u.key===an),g=(n.name||"model").replace(/\.gguf$/i,""),b=u=>String(u).padStart(5,"0");return l.map((u,h)=>{const x=u[0].offset,_=h+1<l.length?l[h+1][0].offset:i,p=h===0?t.kvs.filter(T=>!T.key.startsWith("split.")):f?[f]:[],w=new In;w.u32(sn),w.u32(t.version),w.u64(u.length),w.u64(p.length+3);for(const T of p)w.bytes(T.raw);w.str(Rn),w.u32(2),w.u16(h),w.str(on),w.u32(2),w.u16(l.length),w.str(xn),w.u32(5),w.i32(a.length);for(const T of u)w.bytes(T.raw),w.u64(T.offset-x);const k=w.finish(s),P=n.slice(o+x,o+_);return new File([k,P],`${g}-${b(h+1)}-of-${b(l.length)}.gguf`)})}),dn=1,un={erro_evt:{name:"erro_evt",structName:"glue_msg_error",className:"GlueMsgError",fields:[{type:"str",name:"message",isNullable:!1}]},load_req:{name:"load_req",structName:"glue_msg_load_req",className:"GlueMsgLoadReq",fields:[{type:"arr_str",name:"model_paths",isNullable:!1},{type:"str",name:"mmproj_path",isNullable:!0},{type:"bool",name:"n_ctx_auto",isNullable:!1},{type:"bool",name:"use_mmap",isNullable:!1},{type:"bool",name:"use_mlock",isNullable:!1},{type:"int",name:"n_gpu_layers",isNullable:!1},{type:"bool",name:"token_embd_on_gpu",isNullable:!0},{type:"int",name:"rpc_mem_max",isNullable:!0},{type:"int",name:"n_ctx",isNullable:!1},{type:"int",name:"n_threads",isNullable:!1},{type:"str",name:"model_alias",isNullable:!0},{type:"int",name:"log_level",isNullable:!0},{type:"bool",name:"embeddings",isNullable:!0},{type:"bool",name:"offload_kqv",isNullable:!0},{type:"int",name:"n_batch",isNullable:!0},{type:"int",name:"n_ubatch",isNullable:!0},{type:"int",name:"n_parallel",isNullable:!0},{type:"str",name:"pooling_type",isNullable:!0},{type:"str",name:"rope_scaling_type",isNullable:!0},{type:"float",name:"rope_freq_base",isNullable:!0},{type:"float",name:"rope_freq_scale",isNullable:!0},{type:"float",name:"yarn_ext_factor",isNullable:!0},{type:"float",name:"yarn_attn_factor",isNullable:!0},{type:"float",name:"yarn_beta_fast",isNullable:!0},{type:"float",name:"yarn_beta_slow",isNullable:!0},{type:"int",name:"yarn_orig_ctx",isNullable:!0},{type:"str",name:"cache_type_k",isNullable:!0},{type:"str",name:"cache_type_v",isNullable:!0},{type:"bool",name:"kv_unified",isNullable:!0},{type:"bool",name:"flash_attn",isNullable:!0},{type:"bool",name:"swa_full",isNullable:!0},{type:"int",name:"n_ctx_checkpoints",isNullable:!0},{type:"int",name:"checkpoint_min_step",isNullable:!0},{type:"str",name:"chat_template",isNullable:!0},{type:"bool",name:"jinja",isNullable:!0},{type:"arr_str",name:"default_template_kwargs_keys",isNullable:!0},{type:"arr_str",name:"default_template_kwargs_vals",isNullable:!0},{type:"bool",name:"reasoning",isNullable:!0},{type:"int",name:"image_min_tokens",isNullable:!0},{type:"int",name:"image_max_tokens",isNullable:!0},{type:"bool",name:"warmup",isNullable:!0},{type:"bool",name:"no_kv_offload",isNullable:!0},{type:"bool",name:"mmproj_offload",isNullable:!0},{type:"bool",name:"cont_batching",isNullable:!0},{type:"int",name:"n_keep",isNullable:!0},{type:"bool",name:"ctx_shift",isNullable:!0},{type:"bool",name:"cache_idle_slots",isNullable:!0},{type:"int",name:"n_cache_reuse",isNullable:!0},{type:"arr_str",name:"lora_paths",isNullable:!0},{type:"arr_float",name:"lora_scales",isNullable:!0},{type:"bool",name:"lora_init_without_apply",isNullable:!0},{type:"str",name:"spec_draft_model",isNullable:!0},{type:"int",name:"spec_draft_ngl",isNullable:!0},{type:"int",name:"spec_draft_n_max",isNullable:!0},{type:"int",name:"spec_draft_n_min",isNullable:!0},{type:"float",name:"spec_draft_p_min",isNullable:!0},{type:"int",name:"spec_draft_threads",isNullable:!0},{type:"int",name:"spec_draft_threads_batch",isNullable:!0},{type:"str",name:"spec_type",isNullable:!0},{type:"int",name:"spec_ngram_simple_size_n",isNullable:!0},{type:"int",name:"spec_ngram_simple_size_m",isNullable:!0},{type:"int",name:"spec_ngram_simple_min_hits",isNullable:!0},{type:"int",name:"spec_ngram_mod_n_min",isNullable:!0},{type:"int",name:"spec_ngram_mod_n_max",isNullable:!0},{type:"int",name:"spec_ngram_mod_n_match",isNullable:!0},{type:"arr_str",name:"kv_overrides_keys",isNullable:!0},{type:"arr_str",name:"kv_overrides_vals",isNullable:!0},{type:"int",name:"reasoning_budget_tokens",isNullable:!0},{type:"str",name:"reasoning_budget_message",isNullable:!0},{type:"str",name:"reasoning_format",isNullable:!0},{type:"bool",name:"skip_chat_parsing",isNullable:!0},{type:"bool",name:"prefill_assistant",isNullable:!0}]},load_res:{name:"load_res",structName:"glue_msg_load_res",className:"GlueMsgLoadRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"int",name:"n_rpc_workers",isNullable:!1},{type:"int",name:"n_ctx",isNullable:!1},{type:"int",name:"n_batch",isNullable:!1},{type:"int",name:"n_ubatch",isNullable:!1},{type:"int",name:"n_vocab",isNullable:!1},{type:"int",name:"n_ctx_train",isNullable:!1},{type:"int",name:"n_embd",isNullable:!1},{type:"int",name:"n_layer",isNullable:!1},{type:"arr_str",name:"metadata_key",isNullable:!1},{type:"arr_str",name:"metadata_val",isNullable:!1},{type:"int",name:"token_bos",isNullable:!1},{type:"int",name:"token_eos",isNullable:!1},{type:"int",name:"token_eot",isNullable:!1},{type:"arr_int",name:"list_tokens_eog",isNullable:!1},{type:"bool",name:"add_bos_token",isNullable:!1},{type:"bool",name:"add_eos_token",isNullable:!1},{type:"bool",name:"has_encoder",isNullable:!1},{type:"int",name:"token_decoder_start",isNullable:!1},{type:"str",name:"media_marker",isNullable:!1},{type:"bool",name:"has_image_input",isNullable:!1},{type:"bool",name:"has_audio_input",isNullable:!1},{type:"bool",name:"has_video_input",isNullable:!1},{type:"bool",name:"has_audio_output",isNullable:!1},{type:"bool",name:"has_chat",isNullable:!1},{type:"bool",name:"has_audio_stream",isNullable:!1},{type:"bool",name:"has_live_asr",isNullable:!1},{type:"bool",name:"has_audio_duplex",isNullable:!1},{type:"int",name:"audio_input_rate",isNullable:!1},{type:"int",name:"audio_output_rate",isNullable:!1},{type:"int",name:"audio_output_channels",isNullable:!1},{type:"arr_str",name:"audio_voices",isNullable:!1}]},cmpl_req:{name:"cmpl_req",structName:"glue_msg_completion_req",className:"GlueMsgCompletionReq",fields:[{type:"bool",name:"is_chat",isNullable:!1},{type:"bool",name:"is_asr",isNullable:!1},{type:"str",name:"data_json",isNullable:!1},{type:"arr_raw",name:"files",isNullable:!1}]},cmpl_res:{name:"cmpl_res",structName:"glue_msg_completion_res",className:"GlueMsgCompletionRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"int",name:"req_id",isNullable:!1}]},embd_req:{name:"embd_req",structName:"glue_msg_embedding_req",className:"GlueMsgEmbeddingReq",fields:[{type:"str",name:"data_json",isNullable:!1},{type:"arr_raw",name:"files",isNullable:!1}]},embd_res:{name:"embd_res",structName:"glue_msg_embedding_res",className:"GlueMsgEmbeddingRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"str",name:"message",isNullable:!1},{type:"int",name:"req_id",isNullable:!1}]},rrnk_req:{name:"rrnk_req",structName:"glue_msg_rerank_req",className:"GlueMsgRerankReq",fields:[{type:"str",name:"data_json",isNullable:!1}]},rrnk_res:{name:"rrnk_res",structName:"glue_msg_rerank_res",className:"GlueMsgRerankRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"int",name:"req_id",isNullable:!1}]},sys1_req:{name:"sys1_req",structName:"glue_msg_systemone_req",className:"GlueMsgSystemoneReq",fields:[{type:"str",name:"data_json",isNullable:!1}]},sys1_res:{name:"sys1_res",structName:"glue_msg_systemone_res",className:"GlueMsgSystemoneRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"int",name:"req_id",isNullable:!1}]},tts__req:{name:"tts__req",structName:"glue_msg_tts_req",className:"GlueMsgTtsReq",fields:[{type:"str",name:"data_json",isNullable:!1},{type:"arr_raw",name:"files",isNullable:!1}]},tts__res:{name:"tts__res",structName:"glue_msg_tts_res",className:"GlueMsgTtsRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"str",name:"message",isNullable:!1},{type:"int",name:"req_id",isNullable:!1}]},rtst_req:{name:"rtst_req",structName:"glue_msg_realtime_start_req",className:"GlueMsgRealtimeStartReq",fields:[{type:"str",name:"data_json",isNullable:!1}]},rtst_res:{name:"rtst_res",structName:"glue_msg_realtime_start_res",className:"GlueMsgRealtimeStartRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"str",name:"message",isNullable:!1},{type:"int",name:"req_id",isNullable:!1}]},rtsd_req:{name:"rtsd_req",structName:"glue_msg_realtime_send_req",className:"GlueMsgRealtimeSendReq",fields:[{type:"int",name:"req_id",isNullable:!1},{type:"str",name:"data_json",isNullable:!1}]},rtsd_res:{name:"rtsd_res",structName:"glue_msg_realtime_send_res",className:"GlueMsgRealtimeSendRes",fields:[{type:"bool",name:"success",isNullable:!1}]},gres_req:{name:"gres_req",structName:"glue_msg_get_result_req",className:"GlueMsgGetResultReq",fields:[{type:"int",name:"req_id",isNullable:!1}]},gres_res:{name:"gres_res",structName:"glue_msg_get_result_res",className:"GlueMsgGetResultRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"bool",name:"has_more",isNullable:!1},{type:"bool",name:"is_error",isNullable:!1},{type:"str",name:"data_json",isNullable:!1},{type:"raw",name:"data_raw",isNullable:!1}]},cncl_req:{name:"cncl_req",structName:"glue_msg_cancel_req",className:"GlueMsgCancelReq",fields:[{type:"int",name:"req_id",isNullable:!1}]},cncl_res:{name:"cncl_res",structName:"glue_msg_cancel_res",className:"GlueMsgCancelRes",fields:[{type:"bool",name:"success",isNullable:!1}]},slsv_req:{name:"slsv_req",structName:"glue_msg_slot_save_req",className:"GlueMsgSlotSaveReq",fields:[{type:"int",name:"id_slot",isNullable:!1}]},slsv_res:{name:"slsv_res",structName:"glue_msg_slot_save_res",className:"GlueMsgSlotSaveRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"str",name:"message",isNullable:!1},{type:"int",name:"n_tokens",isNullable:!1},{type:"raw",name:"data",isNullable:!1}]},slrs_req:{name:"slrs_req",structName:"glue_msg_slot_restore_req",className:"GlueMsgSlotRestoreReq",fields:[{type:"int",name:"id_slot",isNullable:!1},{type:"raw",name:"data",isNullable:!1}]},slrs_res:{name:"slrs_res",structName:"glue_msg_slot_restore_res",className:"GlueMsgSlotRestoreRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"str",name:"message",isNullable:!1},{type:"int",name:"n_tokens",isNullable:!1}]},tokn_req:{name:"tokn_req",structName:"glue_msg_tokenize_req",className:"GlueMsgTokenizeReq",fields:[{type:"str",name:"data_json",isNullable:!1}]},tokn_res:{name:"tokn_res",structName:"glue_msg_tokenize_res",className:"GlueMsgTokenizeRes",fields:[{type:"str",name:"data_json",isNullable:!1}]},dtkn_req:{name:"dtkn_req",structName:"glue_msg_detokenize_req",className:"GlueMsgDetokenizeReq",fields:[{type:"str",name:"data_json",isNullable:!1}]},dtkn_res:{name:"dtkn_res",structName:"glue_msg_detokenize_res",className:"GlueMsgDetokenizeRes",fields:[{type:"str",name:"data_json",isNullable:!1}]},tbop_req:{name:"tbop_req",structName:"glue_msg_test_backend_ops_req",className:"GlueMsgTestBackendOpsReq",fields:[{type:"arr_str",name:"args",isNullable:!1}]},tbop_res:{name:"tbop_res",structName:"glue_msg_test_backend_ops_res",className:"GlueMsgTestBackendOpsRes",fields:[{type:"int",name:"retcode",isNullable:!1},{type:"bool",name:"success",isNullable:!1}]}},te=new Uint8Array([71,76,85,69]),Ee=0,Un=1,qn=2,jn=3,Ln=4,On=5,Dn=6,Wn=7,zn=8,Bn=9,Gn=10,fn={str:Ln,int:qn,float:jn,bool:Un,raw:On,arr_str:Bn,arr_int:Wn,arr_float:zn,arr_bool:Dn,arr_raw:Gn,null:Ee};function Hn(n){let e=0;const r=new DataView(n.buffer),t=()=>{const p=r.getUint32(e,!0);return e+=4,p},a=()=>{const p=r.getInt32(e,!0);return e+=4,p},s=()=>{const p=r.getFloat32(e,!0);return e+=4,p},o=()=>t()!==0,i=p=>{const w=p??t(),k=new TextDecoder().decode(n.slice(e,e+w));return e+=w,k},l=()=>{const p=t(),w=n.slice(e,e+p);return e+=p,w},c=p=>{const w=t(),k=new Array(w);for(let P=0;P<w;P++)k[P]=p();return k},f=()=>null,g=p=>{switch(p.type){case"str":return i();case"int":return a();case"float":return s();case"bool":return o();case"raw":return l();case"arr_str":return c(i);case"arr_int":return c(a);case"arr_float":return c(s);case"arr_bool":return c(o);case"arr_raw":return c(l);case"null":return f()}},b=n[0]===te[0]&&n[1]===te[1]&&n[2]===te[2]&&n[3]===te[3];if(e+=4,!b)throw new Error("Invalid magic number");if(t()!==dn)throw new Error("Invalid version number");const h=i(8),x=un[h];if(!x)throw new Error(`Unknown message name: ${h}`);const _={_name:h};for(const p of x.fields){const w=t();if(w===Ee){if(!p.isNullable)throw new Error(`${h}: Expect field ${p.name} to be non-nullable`);_[p.name]=null;continue}if(w!==fn[p.type])throw new Error(`${h}: Expect field ${p.name} to have type ${p.type}`);_[p.name]=g(p)}return _}function Jn(n){const e=un[n._name];if(!e)throw new Error(`Unknown message name: ${n._name}`);const r=[],t=u=>{const h=new ArrayBuffer(4);new DataView(h).setUint32(0,u,!0),r.push(new Uint8Array(h))},a=u=>{const h=new ArrayBuffer(4);new DataView(h).setInt32(0,u,!0),r.push(new Uint8Array(h))},s=u=>{const h=new ArrayBuffer(4);new DataView(h).setFloat32(0,u,!0),r.push(new Uint8Array(h))},o=u=>{t(u?1:0)},i=u=>{const h=new TextEncoder().encode(u);t(h.byteLength),r.push(h)},l=u=>{t(u.byteLength),r.push(u)},c=(u,h)=>{t(u.length);for(const x of u)h(x)};r.push(te),t(dn);{const u=new TextEncoder().encode(n._name);r.push(u)}for(const u of e.fields){const h=n[u.name];if(!u.isNullable&&h==null)throw new Error(`${n._name}: Expect field ${u.name} to be non-nullable`);if(h==null){t(Ee);continue}switch(t(fn[u.type]),u.type){case"str":i(h);break;case"int":a(h);break;case"float":s(h);break;case"bool":o(h);break;case"raw":l(h);break;case"arr_str":c(h,i);break;case"arr_int":c(h,a);break;case"arr_float":c(h,s);break;case"arr_bool":c(h,o);break;case"arr_raw":c(h,l);break}}const f=r.reduce((u,h)=>u+h.byteLength,0),g=new Uint8Array(f);let b=0;for(const u of r)g.set(u,b),b+=u.byteLength;return g}new TextDecoder;var xe=/-(\d{5})-of-(\d{5})\.gguf(?:\?.*)?$/,$e=n=>{const e=n.match(xe);return e?{baseURL:n.replace(xe,""),current:parseInt(e[1]),total:parseInt(e[2])}:{baseURL:n,current:1,total:1}},Yn=n=>{n.every(r=>!!r.name)&&n.length>1&&n.sort((t,a)=>{const s=$e(t.name),o=$e(a.name);return s.current-o.current})},Kn=n=>new Promise(e=>setTimeout(e,n)),Pe=n=>typeof document>"u"?new URL(n,self.location.href).href:new URL(n,document.baseURI).href,Ce=(n,e)=>Array(Math.max(e-String(n).length+1,0)).join("0")+n,ue=n=>n.reduce((e,r)=>e+r,0),ce=n=>!!(n!=null&&n.startsWith),hn="mmproj.gguf",mn="draft.gguf",Te=n=>d(void 0,null,function*(){let e;try{e=yield Tn(n)}catch{return{role:"model"}}if(e.arch==="clip")return{role:"mmproj"};if(e.type==="adapter")return{role:"lora"};if(e.arch==="dflash")return{role:"draft",spec_type:"draft-dflash"};if(e.arch==="eagle3")return{role:"draft",spec_type:"draft-eagle3"};if(e.splitCount<=1){const r=new Set,t=new Set;for(const a of e.tensorNames){const s=a.match(/^blk\.(\d+)\.(nextn\.)?/);s&&(r.add(s[1]),s[2]&&t.add(s[1]))}if(t.size>0&&[...r].every(a=>t.has(a)))return{role:"draft",spec_type:"draft-mtp"}}return{role:"model"}}),Vn=(n,e,...r)=>d(void 0,[n,e,...r],function*(t,a,s=[]){const o=[];let i=null,l=null;const c=[...s],f=(_,p)=>{if(l)throw new Error("More than one speculative draft model is given");l={blob:_,spec_type:p}};if(a){const _=yield Te(a);f(a,_.role==="draft"?_.spec_type:"draft-simple")}for(const _ of t){const p=yield Te(_);if(p.role==="mmproj"){if(i)throw new Error("More than one mmproj file is given");i=_}else p.role==="lora"?c.push(_):p.role==="draft"?f(_,p.spec_type):o.push(_)}if(o.length===0)throw new Error("No model file is given");o.length===1&&o.splice(0,1,...yield Fn(o[0])),Yn(o);const g=o.map((_,p)=>({blob:_,name:`model-${Ce(p+1,5)}-of-${Ce(o.length,5)}.gguf`})),b=i?{blob:i,name:hn}:null,u=l,h=u?{blob:u.blob,name:mn,spec_type:u.spec_type}:null,x=c.map((_,p)=>({blob:_,name:`lora-${p+1}.gguf`}));return{llm:g,mmproj:b,draft:h,loras:x,all:[...g,...b?[b]:[],...h?[{blob:h.blob,name:h.name}]:[],...x]}}),Ie=()=>(n=>d(void 0,null,function*(){try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(n)}catch{return!1}}))(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11])),Qn=()=>d(void 0,null,function*(){return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,8,1,6,0,6,64,25,11,11]))}),Xn=()=>d(void 0,null,function*(){return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]))}),le=()=>!!WebAssembly.Suspending,Fe=()=>!!navigator.gpu,pn=()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,0,253,15,65,0,253,15,253,128,2,11])),Zn=()=>d(void 0,null,function*(){if(!(yield Qn()))throw new Error("WebAssembly runtime does not support exception handling");if(!(yield Xn()))throw new Error("WebAssembly runtime does not support SIMD")}),fe=()=>!!navigator.userAgent.match(/Firefox\/([0-9\.]+)(?:\s|$)/),et=/^.*\.gguf(?:\?.*)?$/,nt=n=>et.test(n),_n=()=>!!navigator.userAgent.match(/Version\/([0-9\._]+).*Mobile.*Safari.*/),gn=n=>{const e=URL.createObjectURL(ce(n)?new Blob([n],{type:"text/javascript"}):n);return new Worker(e,{type:"module"})},tt=n=>(...e)=>{let r=[],t,a;return r.push(new Promise((s,o)=>{t=s,a=o})),n(...e,(s,o,i)=>{if(i){a(i);return}t([s,o]),r.push(new Promise((l,c)=>{t=l,a=c}))}),function(){return Ae(this,null,function*(){let s;for(let o=0,i=!1;!i;o++)[s,i]=yield new K(r[o]),delete r[o],s!==void 0&&(yield s)})}()},oe=n=>le()||n,rt=()=>!le()||!pn(),Ue=16,qe={autoMinSize:2.5*1024*1024*1024,mainMemMax:3584},he="b12637-0b51bb2",st=`// Start the main llama.cpp
let wllamaMalloc;
let wllamaStart;
let wllamaAction;
let wllamaExit;
let wllamaDebug;
let wllamaRpcServe;

let Module = null;
let lastStack = '';
let isAborted = false;
let hasMultithread = false;

//////////////////////////////////////////////////////////////
// UTILS
//////////////////////////////////////////////////////////////

// send message back to main thread
const msg = (data, transfer) => postMessage(data, transfer);

// Convert CPP log into JS log
const cppLogToJSLog = (line) => {
  const matched = line.match(/@@(DEBUG|INFO|WARN|ERROR)@@(.*)/);
  return !!matched
    ? {
        level: (matched[1] === 'INFO' ? 'debug' : matched[1]).toLowerCase(),
        text: matched[2],
      }
    : { level: 'log', text: line };
};

const getHeapU8 = () => {
  const buffer = Module.wasmMemory.buffer;
  return new Uint8Array(buffer);
};

// Get module config that forwards stdout/err to main thread
const getWModuleConfig = (_argMainScriptBlob, wasmModule) => {
  var pathConfig = RUN_OPTIONS.pathConfig;
  var pthreadPoolSize = RUN_OPTIONS.nbThread;
  var argMainScriptBlob = _argMainScriptBlob;

  hasMultithread = pthreadPoolSize > 1;

  msg({
    verb: 'console.debug',
    args: [
      \`Multithread enabled: \${hasMultithread}, pthreadPoolSize: \${pthreadPoolSize}\`,
    ],
  });

  if (!pathConfig['wllama.wasm']) {
    throw new Error('"wllama.wasm" is missing in pathConfig');
  }
  return {
    noInitialRun: true,
    // wasm is compiled by main thread; onSuccess needs the module to share it with pthreads
    instantiateWasm: function (imports, onSuccess) {
      WebAssembly.instantiate(wasmModule, imports)
        .then((instance) => onSuccess(instance, wasmModule))
        .catch(handleError);
      return {};
    },
    print: function (text) {
      if (arguments.length > 1)
        text = Array.prototype.slice.call(arguments).join(' ');
      msg({ verb: 'console.log', args: [text] });
    },
    printErr: function (text) {
      if (arguments.length > 1)
        text = Array.prototype.slice.call(arguments).join(' ');
      if (text.startsWith('@@STACK@@')) {
        lastStack = text.slice('@@STACK@@'.length);
        return;
      }
      const logLine = cppLogToJSLog(text);
      msg({ verb: 'console.' + logLine.level, args: [logLine.text] });
    },
    locateFile: function (filename, basePath) {
      const p = pathConfig[filename];
      const truncate = (str) =>
        str.length > 128 ? \`\${str.substr(0, 128)}...\` : str;
      if (filename.match(/wllama\\.worker\\.js/)) {
        msg({
          verb: 'console.error',
          args: [
            '"wllama.worker.js" is removed from v2.2.1. Hint: make sure to clear browser\\'s cache.',
          ],
        });
      } else {
        msg({
          verb: 'console.debug',
          args: [\`Loading "\${filename}" from "\${truncate(p)}"\`],
        });
        return p;
      }
    },
    mainScriptUrlOrBlob: hasMultithread
      ? argMainScriptBlob
      : 'throw new Error("Multithreading is not enabled")',
    pthreadPoolSize: hasMultithread ? pthreadPoolSize : 0,
    wasmMemory: hasMultithread ? getWasmMemory() : null,
    onAbort: function (reason) {
      isAborted = true;
      rpcFailAll();
      // the reason can be an Error (for example a failed wasm instantiate)
      const message = reason?.message ?? String(reason);
      msg({ verb: 'signal.abort', args: ['abort', message, lastStack, null] });
    },
    onExit: function (code) {
      isAborted = true;
      const callstack = new Error().stack.toString();
      msg({
        verb: 'signal.abort',
        args: ['abort', 'exit(' + code + ')', callstack, null],
      });
    },
  };
};

// Get the memory to be used by wasm. (Only used in multi-thread mode)
// Because we have a weird OOM issue on iOS, we need to try some values
// See: https://github.com/emscripten-core/emscripten/issues/19144
//      https://github.com/godotengine/godot/issues/70621
const getWasmMemory = () => {
  let minBytes = 128 * 1024 * 1024;
  let maxBytes = 4096 * 1024 * 1024;
  let stepBytes = 128 * 1024 * 1024;
  while (maxBytes > minBytes) {
    try {
      const wasmMemory = new WebAssembly.Memory({
        initial: minBytes / 65536,
        maximum: maxBytes / 65536,
        shared: true,
      });
      return wasmMemory;
    } catch (e) {
      maxBytes -= stepBytes;
      continue; // retry
    }
  }
  throw new Error('Cannot allocate WebAssembly.Memory');
};

//////////////////////////////////////////////////////////////
// HEAPFS PATCH
//////////////////////////////////////////////////////////////

/**
 * By default, emscripten uses memfs. The way it works is by
 * allocating new Uint8Array in javascript heap. This is not good
 * because it requires files to be copied to wasm heap each time
 * a file is read.
 *
 * HeapFS is an alternative, which resolves this problem by
 * allocating space for file directly inside wasm heap. This
 * allows us to mmap without doing any copy.
 *
 * For llama.cpp, this is great because we use MAP_SHARED
 *
 * Ref: https://github.com/ngxson/wllama/pull/39
 * Ref: https://github.com/emscripten-core/emscripten/blob/main/src/library_memfs.js
 */

const fsNameToFile = {}; // map Name => File
const fsIdToFile = {}; // map ID => File
let currFileId = 0;

// Patch and redirect memfs calls to wllama
const patchHeapFS = () => {
  const m = Module;
  // save functions
  m.MEMFS.stream_ops._read = m.MEMFS.stream_ops.read;
  m.MEMFS.stream_ops._write = m.MEMFS.stream_ops.write;
  m.MEMFS.stream_ops._llseek = m.MEMFS.stream_ops.llseek;
  m.MEMFS.stream_ops._allocate = m.MEMFS.stream_ops.allocate;
  m.MEMFS.stream_ops._mmap = m.MEMFS.stream_ops.mmap;
  m.MEMFS.stream_ops._msync = m.MEMFS.stream_ops.msync;

  const patchStream = (stream) => {
    const name = stream.node.name;
    if (fsNameToFile[name]) {
      const f = fsNameToFile[name];
      const ptr = Number(f.ptr);
      stream.node.contents = getHeapU8().subarray(ptr, ptr + f.size);
      stream.node.usedBytes = f.size;
    }
  };

  // replace "read" functions
  m.MEMFS.stream_ops.read = function (
    stream,
    buffer,
    offset,
    length,
    position
  ) {
    patchStream(stream);
    return m.MEMFS.stream_ops._read(stream, buffer, offset, length, position);
  };
  m.MEMFS.ops_table.file.stream.read = m.MEMFS.stream_ops.read;

  // replace "llseek" functions
  m.MEMFS.stream_ops.llseek = function (stream, offset, whence) {
    patchStream(stream);
    return m.MEMFS.stream_ops._llseek(stream, offset, whence);
  };
  m.MEMFS.ops_table.file.stream.llseek = m.MEMFS.stream_ops.llseek;

  // replace "mmap" functions
  m.MEMFS.stream_ops.mmap = function (stream, length, position, prot, flags) {
    patchStream(stream);
    const name = stream.node.name;
    if (fsNameToFile[name]) {
      const f = fsNameToFile[name];
      const mmapPtr = f.ptr + position;
      return {
        ptr: mmapPtr,
        allocated: false,
      };
    } else {
      return m.MEMFS.stream_ops._mmap(stream, length, position, prot, flags);
    }
  };
  m.MEMFS.ops_table.file.stream.mmap = m.MEMFS.stream_ops.mmap;

  // mount FS
  m.FS.mkdir('/models');
  m.FS.mount(m.MEMFS, { root: '.' }, '/models');
};

// Allocate a new file in wllama heapfs, returns file ID
const heapfsAlloc = (name, size, allocBuffer) => {
  if (size < 1) {
    throw new Error('File size must be bigger than 0');
  }
  const m = Module;
  // >>> 0: a wasm32 pointer above 2GB arrives as a negative number
  const ptr = allocBuffer ? m.mmapAlloc(size) >>> 0 : 0;
  const file = {
    ptr: ptr,
    size: size,
    id: currFileId++,
  };
  fsIdToFile[file.id] = file;
  fsNameToFile[name] = file;
  return file.id;
};

// Add new file to wllama heapfs, return number of written bytes
const heapfsWrite = (id, buffer, offset) => {
  if (fsIdToFile[id]) {
    const { ptr, size } = fsIdToFile[id];
    const afterWriteByte = offset + buffer.byteLength;
    if (afterWriteByte > size) {
      throw new Error(
        \`File ID \${id} write out of bound, afterWriteByte = \${afterWriteByte} while size = \${size}\`
      );
    }
    getHeapU8().set(buffer, Number(ptr) + offset);
    return buffer.byteLength;
  } else {
    throw new Error(\`File ID \${id} not found in heapfs\`);
  }
};

//////////////////////////////////////////////////////////////
// ASYNC FILE READ
//////////////////////////////////////////////////////////////

let isAwaitReading = false;
let pendingReadPromise = null;
let pendingReadResolve = null;
let pendingReadReject = null;

const _stripModelsPrefix = (path) => path.replace(/^\\/?models\\//, '');

// reads are split in chunks of READ_CHUNK at most (postMessage cannot send an ArrayBuffer bigger than 2GB).
// Each chunk is a new ArrayBuffer, garbage once copied to the heap: small chunks keep that garbage small while loading.
// llama.cpp uploads the weights to the GPU and to rpc workers in reads of 1MB, one round trip to the main thread each,
// so sequential reads get a read-ahead that grows (8 times the read, then 4 times more each time) up to READ_CHUNK; other reads (small tensors, the loader jumps between them) get only what they ask for
const READ_CHUNK = 32 * 1024 * 1024;
let readAhead = null; // { name, offset, bytes }: the rest of the last chunk
let seqName = null; // the next sequential read is name at seqNext
let seqNext = -1;
let seqWindow = 0;

// Files of the OPFS cache are read with a sync access handle, straight into the heap: no Blob, no round trip to the main thread
// (12-25x faster on Android). It is opened when needed and closed after each wasm call, so the cache can change the file in between
const opfsFiles = {}; // name -> { path (in OPFS), size, access, failed }

// returns the number of bytes read, or -1 to read the Blob instead
const opfsRead = async (name, offset, req_size, out_ptr) => {
  const f = opfsFiles[name];
  if (!f || f.failed) return -1;
  try {
    if (!f.access) {
      let dir = await navigator.storage.getDirectory();
      for (const d of f.path.slice(0, -1))
        dir = await dir.getDirectoryHandle(d);
      const handle = await dir.getFileHandle(f.path[f.path.length - 1]);
      f.access = await handle.createSyncAccessHandle({ mode: 'read-only' });
      if (f.access.getSize() !== f.size) {
        throw new Error('the file in the cache changed');
      }
      if (!f.used) {
        f.used = true;
        msg({
          verb: 'console.debug',
          args: [\`Reading \${name} with an OPFS sync access handle\`],
        });
      }
    }
    return f.access.read(getHeapU8().subarray(out_ptr, out_ptr + req_size), {
      at: offset,
    });
  } catch (err) {
    // for example: another tab has the file open, or the browser does not have sync access handles
    f.failed = true;
    msg({
      verb: 'console.warn',
      args: [
        \`Cannot read \${name} with an OPFS sync access handle, reading the Blob instead: \${err}\`,
      ],
    });
    return -1;
  }
};

const opfsCloseAll = () => {
  for (const f of Object.values(opfsFiles)) {
    if (f.access) {
      try {
        f.access.close();
      } catch {}
      f.access = null;
    }
  }
};

// Called from EM_ASYNC_JS stub in cpp/wllama-patch.cpp (path is already a JS string)
const _wllama_js_file_read = async (path, offset, req_size, out_ptr) => {
  const name = _stripModelsPrefix(path);
  const n = await opfsRead(name, offset, req_size, out_ptr);
  if (n >= 0) return n;
  let total = 0;
  while (total < req_size) {
    const pos = offset + total;
    const left = req_size - total;
    const ra = readAhead;
    if (
      ra &&
      ra.name === name &&
      pos >= ra.offset &&
      pos < ra.offset + ra.bytes.length
    ) {
      const start = pos - ra.offset;
      const n = Math.min(left, ra.bytes.length - start);
      getHeapU8().set(ra.bytes.subarray(start, start + n), out_ptr + total);
      total += n;
      seqName = name;
      seqNext = pos + n;
      continue;
    }
    const sequential = name === seqName && pos === seqNext;
    seqWindow = sequential ? Math.max(seqWindow * 4, left * 8) : 0;
    const size = Math.min(READ_CHUNK, Math.max(left, seqWindow));
    const bytes = await readFileBytes(name, pos, size);
    const n = Math.min(left, bytes.length);
    getHeapU8().set(bytes.subarray(0, n), out_ptr + total);
    total += n;
    readAhead = bytes.length > n ? { name, offset: pos, bytes } : null;
    seqName = name;
    seqNext = pos + n;
    if (n < left && bytes.length < size) break; // end of file
  }
  return total;
};

const readFileBytes = async (name, offset, req_size) => {
  pendingReadPromise = new Promise((res, rej) => {
    pendingReadResolve = res;
    pendingReadReject = rej;
  });
  isAwaitReading = true;

  postMessage({ verb: 'fs.read_req', args: [name, offset, req_size] });

  let data;
  try {
    data = await pendingReadPromise;
  } finally {
    isAwaitReading = false;
    pendingReadPromise = null; // do not keep the read buffer alive
    pendingReadResolve = null;
    pendingReadReject = null;
  }
  return new Uint8Array(data);
};

//////////////////////////////////////////////////////////////
// MAIN CODE
//////////////////////////////////////////////////////////////

const callWrapper = (name, ret, args, isAsync) => {
  const fn = Module.cwrap(
    name,
    ret,
    args,
    isAsync ? { async: true } : undefined
  );
  return async (action, req) => {
    // console.log(\`Calling \${name} with action:\`, action, 'and req:', req);
    let result;
    try {
      if (args.length === 2) {
        result = isAsync ? await fn(action, req) : fn(action, req);
      } else {
        result = fn();
      }
    } catch (ex) {
      console.error(ex);
      throw ex;
    }
    return result;
  };
};

// re-entering the wasm while a call is suspended (JSPI / asyncify) corrupts its state, so only one call runs at a time and the rest wait in the queue
let wasmCallBusy = false;
const wasmCallQueue = [];

const runWasmCall = async (callbackId, fn) => {
  if (isAborted) {
    // the wasm is dead, fail fast instead of calling into it
    msg({ callbackId, err: 'wllama has crashed, please reload the module' });
    return;
  }
  if (wasmCallBusy) {
    wasmCallQueue.push({ callbackId, fn });
    return;
  }
  wasmCallBusy = true;
  try {
    await fn();
  } finally {
    opfsCloseAll();
    wasmCallBusy = false;
    if (isAborted) {
      // do not touch the wasm again after it aborted; the main thread already rejected the queued tasks
      wasmCallQueue.length = 0;
    } else {
      const next = wasmCallQueue.shift();
      if (next) runWasmCall(next.callbackId, next.fn);
    }
  }
};

const runAction = async (data) => {
  const { args, callbackId } = data;
  const argAction = args[0];
  const argEncodedMsg = args[1];
  try {
    // >>> 0: a wasm32 pointer above 2GB arrives as a negative number
    const inputPtr = (await wllamaMalloc(argEncodedMsg.byteLength, 0)) >>> 0;
    // copy data to wasm heap
    const inputBuffer = new Uint8Array(
      getHeapU8().buffer,
      Number(inputPtr),
      argEncodedMsg.byteLength
    );
    inputBuffer.set(argEncodedMsg, 0);
    const outputPtr = (await wllamaAction(argAction, inputPtr)) >>> 0;
    if (!Number(outputPtr)) {
      msg({
        callbackId,
        err: \`Action "\${argAction}" failed, see the native log\`,
      });
      return;
    }
    // length of output buffer is written at the first 4 bytes of input buffer
    const outputLen = new Uint32Array(
      getHeapU8().buffer,
      Number(inputPtr),
      1
    )[0];
    // copy the output buffer to JS heap
    const outputBuffer = new Uint8Array(outputLen);
    const outputSrcView = new Uint8Array(
      getHeapU8().buffer,
      Number(outputPtr),
      outputLen
    );
    outputBuffer.set(outputSrcView, 0); // copy it
    msg({ callbackId, result: outputBuffer }, [outputBuffer.buffer]);
  } catch (err) {
    handleError(err);
  }
};

function handleError(err) {
  // If WASM already aborted, onAbort already sent signal.abort; skip to avoid
  // re-reporting the resulting WebAssembly.RuntimeError as a JS exception.
  if (isAborted) return;

  const message = err ? err.message || String(err) : 'Unknown error';
  const stack = err ? err.stack || String(err) : '';
  msg({
    verb: 'signal.abort',
    args: ['exception', message, stack, err],
  });
}

onmessage = async (e) => {
  if (!e.data) return;
  const { verb, args, callbackId } = e.data;

  // fs.read_res arrives while wasm is JSPI-suspended; resolve the pending promise.
  if (verb === 'fs.read_res') {
    if (pendingReadResolve) {
      pendingReadResolve(args[0]);
    }
    return;
  }

  // Guard: while awaiting a file read, reject any other incoming task.
  if (isAwaitReading) {
    if (callbackId) {
      msg({
        callbackId,
        err: 'Worker is suspended waiting for file data (JSPI)',
      });
    }
    return;
  }

  if (!callbackId) {
    msg({ verb: 'console.error', args: ['callbackId is required', e.data] });
    return;
  }

  if (verb === 'module.init') {
    const argMainScriptBlob = args[0];
    const argUseAsyncFile = args[1];
    const argWasmModule = args[2];
    const argRpc = args[3]; // { env, channels } of the rpc workers
    try {
      Module = getWModuleConfig(argMainScriptBlob, argWasmModule);
      if (argRpc) {
        rpcSetChannels(argRpc.channels);
        // ggml-rpc does its I/O in a thread per server: send the channels to the pthread workers, and add one thread per server (the exception to the pool size rule, see README-dev.md)
        const BaseWorker = self.Worker;
        self.Worker = class extends BaseWorker {
          constructor(...a) {
            super(...a);
            this.postMessage({ cmd: 'wllamaRpc', channels: argRpc.channels });
          }
        };
        if (Module.pthreadPoolSize) {
          Module.pthreadPoolSize += argRpc.channels.length;
        }
      }
      Module.preRun = () => {
        if (argUseAsyncFile) {
          Module.ENV['USE_ASYNC_FILE'] = '1';
        }
        Object.assign(Module.ENV, argRpc?.env ?? {});
      };
      Module.onRuntimeInitialized = () => {
        // async call once module is ready
        // init FS
        patchHeapFS();
        // init cwrap
        const pointer = 'number';
        // TODO: note sure why emscripten cannot bind if there is only 1 argument
        wllamaMalloc = callWrapper('wllama_malloc', pointer, [
          'number',
          pointer,
        ]);
        wllamaStart = callWrapper('wllama_start', 'string', [], true);
        wllamaAction = callWrapper(
          'wllama_action',
          pointer,
          ['string', pointer],
          true
        );
        wllamaExit = callWrapper('wllama_exit', 'string', []);
        wllamaDebug = callWrapper('wllama_debug', 'string', []);
        wllamaRpcServe = Module.cwrap(
          'wllama_rpc_serve',
          null,
          ['number', 'number'],
          { async: true }
        );
        msg({ callbackId, result: null });
      };
      wModuleInit();
    } catch (err) {
      handleError(err);
    }
    return;
  }

  if (verb === 'fs.alloc') {
    const argFilename = args[0];
    const argSize = args[1];
    const argAllocBuffer = args[2];
    if (args[3]) {
      opfsFiles[argFilename] = {
        path: args[3],
        size: argSize,
        access: null,
        failed: false,
      };
    }
    try {
      // create blank file
      const emptyBuffer = new ArrayBuffer(0);
      Module['FS_createDataFile'](
        '/models',
        argFilename,
        emptyBuffer,
        true,
        true,
        true
      );
      // alloc data on heap
      const fileId = heapfsAlloc(argFilename, argSize, argAllocBuffer);
      msg({ callbackId, result: { fileId } });
    } catch (err) {
      handleError(err);
    }
    return;
  }

  if (verb === 'fs.write') {
    const argFileId = args[0];
    const argBuffer = args[1];
    const argOffset = args[2];
    try {
      const writtenBytes = heapfsWrite(argFileId, argBuffer, argOffset);
      msg({ callbackId, result: { writtenBytes } });
    } catch (err) {
      handleError(err);
    }
    return;
  }

  // rpc worker: serve the CPU backend to the main wasm, this call never returns
  if (verb === 'rpc.serve') {
    const [port, nThreads] = args;
    msg({ callbackId, result: null });
    wllamaRpcServe(port, nThreads).catch((err) => {
      rpcFailAll();
      handleError(err);
    });
    return;
  }

  if (verb === 'wllama.start') {
    await runWasmCall(callbackId, async () => {
      try {
        const result = await wllamaStart();
        msg({ callbackId, result });
      } catch (err) {
        handleError(err);
      }
    });
    return;
  }

  if (verb === 'wllama.action') {
    await runWasmCall(callbackId, () => runAction(e.data));
    return;
  }

  if (verb === 'wllama.exit') {
    await runWasmCall(callbackId, async () => {
      try {
        const result = await wllamaExit();
        msg({ callbackId, result });
      } catch (err) {
        handleError(err);
      }
    });
    return;
  }

  if (verb === 'wllama.debug') {
    await runWasmCall(callbackId, async () => {
      try {
        const result = await wllamaDebug();
        msg({ callbackId, result });
      } catch (err) {
        handleError(err);
      }
    });
    return;
  }
};
`,at=`let accessHandle;
let fileHandler;
let writePos = 0;
let abortController = new AbortController();

// keep the first \`offset\` bytes, the next writes go after them
async function openFile(filename, offset = 0) {
  const opfsRoot = await navigator.storage.getDirectory();
  const cacheDir = await opfsRoot.getDirectoryHandle('cache', { create: true });
  fileHandler = await cacheDir.getFileHandle(filename, { create: true });
  accessHandle = await fileHandler.createSyncAccessHandle();
  accessHandle.truncate(offset);
  writePos = offset;
}

async function writeFile(buf) {
  await writeFileAt(buf, writePos);
  writePos += buf.byteLength;
}

async function writeFileAt(buf, pos) {
  let n;
  try {
    n = accessHandle.write(buf, { at: pos });
  } catch (e) {
    // iOS Safari can close the handle in the middle of a download, open a new one and try once more
    if (e?.name !== 'InvalidStateError') throw e;
    accessHandle = await fileHandler.createSyncAccessHandle();
    n = accessHandle.write(buf, { at: pos });
  }
  // Chrome stops a file at 2000MB in an incognito window, the write returns a wrong count instead of throwing
  if (n !== buf.byteLength) {
    throw new DOMException(
      \`Cannot write past \${pos} bytes, the storage is full\`,
      'QuotaExceededError'
    );
  }
}

async function closeFile() {
  accessHandle.flush();
  accessHandle.close();
}

async function writeTextFile(filename, str) {
  await openFile(filename);
  await writeFile(new TextEncoder().encode(str));
  await closeFile();
}

const throttled = (func, delay) => {
  let lastRun = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastRun > delay) {
      lastRun = now;
      func.apply(null, args);
    }
  };
};

const assertNonNull = (val) => {
  if (val === null || val === undefined) {
    throw new Error('OPFS Worker: Assertion failed');
  }
};

// respond to main thread
const resOK = () => postMessage({ ok: true });
const resProgress = (loaded, total) =>
  postMessage({ progress: { loaded, total } });
const resErr = (err) => postMessage({ err });

onmessage = async (e) => {
  try {
    if (!e.data) return;

    /**
     * @param {Object} e.data
     *
     * Fine-control FS actions:
     * - { action: 'open', filename: 'string', offset: number }
     * - { action: 'write', buf: ArrayBuffer }
     * - { action: 'close' }
     *
     * Simple write API:
     * - { action: 'write-simple', filename: 'string', buf: ArrayBuffer }
     *
     * Download API:
     * - { action: 'download', url: 'string', filename: 'string', options: Object, metadataFileName: 'string' }
     * - { action: 'download-abort' }
     */
    const {
      action,
      filename,
      buf,
      url,
      options,
      metadataFileName,
      metadataAdditional,
    } = e.data;

    if (action === 'open') {
      assertNonNull(filename);
      await openFile(filename, e.data.offset ?? 0);
      return resOK();
    } else if (action === 'write') {
      assertNonNull(buf);
      await writeFile(buf);
      return resOK();
    } else if (action === 'write-at') {
      assertNonNull(buf);
      await writeFileAt(buf, e.data.pos);
      return resOK();
    } else if (action === 'close') {
      await closeFile();
      return resOK();
    } else if (action === 'write-simple') {
      assertNonNull(filename);
      assertNonNull(buf);
      await openFile(filename);
      await writeFile(buf);
      await closeFile();
      return resOK();
    } else if (action === 'download') {
      assertNonNull(url);
      assertNonNull(filename);
      assertNonNull(metadataFileName);
      assertNonNull(options);
      assertNonNull(options.aborted);
      abortController = new AbortController();
      if (options.aborted) abortController.abort();
      const response = await fetch(url, {
        ...options,
        signal: abortController.signal,
      });
      const contentLength = response.headers.get('content-length');
      const etag = (response.headers.get('etag') || '').replace(
        /[^A-Za-z0-9]/g,
        ''
      );
      const total = parseInt(contentLength, 10);
      const reader = response.body.getReader();
      await openFile(filename);
      let loaded = 0;
      const throttledProgress = throttled(resProgress, 100);
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        loaded += value.byteLength;
        await writeFile(value);
        throttledProgress(loaded, total);
      }
      resProgress(total, total); // 100% done
      await closeFile();
      // make sure this is in-sync with CacheEntryMetadata
      await writeTextFile(
        metadataFileName,
        JSON.stringify({
          originalURL: url,
          originalSize: total,
          etag,
          ...metadataAdditional,
        })
      );
      return resOK();
    } else if (action === 'download-abort') {
      if (abortController) {
        abortController.abort();
      }
      return;
    }

    throw new Error('OPFS Worker: Invalid action', e.data);
  } catch (err) {
    return resErr(err);
  }
};
`,ot=`// Firefox resolves WebGPU promises (onSubmittedWorkDone, mapAsync) only on a 100 ms timer: https://bugzilla.mozilla.org/show_bug.cgi?id=1870699
// A read back of a WebGPU canvas makes Firefox poll the device at once, and the poll also resolves our pending promises.
// So after each wait starts, we draw a 1x1 WebGPU canvas into a 2D canvas. See "Patches" in README-dev.md
(() => {
  if (
    typeof GPUAdapter === 'undefined' ||
    !/Firefox\\//.test(navigator.userAgent)
  ) {
    return;
  }

  let device = null;
  let gpuCanvas = null;
  let gpuCtx = null;
  let ctx2d = null;

  const requestDevice = GPUAdapter.prototype.requestDevice;
  GPUAdapter.prototype.requestDevice = async function (...args) {
    device = await requestDevice.apply(this, args);
    return device;
  };

  const poll = () => {
    if (!device) {
      return;
    }
    try {
      if (!gpuCanvas) {
        gpuCanvas = new OffscreenCanvas(1, 1);
        gpuCtx = gpuCanvas.getContext('webgpu');
        gpuCtx.configure({
          device,
          format: navigator.gpu.getPreferredCanvasFormat(),
          alphaMode: 'opaque',
        });
        ctx2d = new OffscreenCanvas(1, 1).getContext('2d');
      }
      // without new work on the canvas, Firefox gives the last frame and does not poll
      const encoder = device.createCommandEncoder();
      encoder
        .beginRenderPass({
          colorAttachments: [
            {
              view: gpuCtx.getCurrentTexture().createView(),
              loadOp: 'clear',
              storeOp: 'store',
            },
          ],
        })
        .end();
      device.queue.submit([encoder.finish()]);
      ctx2d.drawImage(gpuCanvas, 0, 0);
    } catch (e) {
      // stop polling, the waits use the 100 ms timer again
      console.warn('wllama: WebGPU poll patch disabled:', e);
      device = null;
    }
  };

  const onSubmittedWorkDone = GPUQueue.prototype.onSubmittedWorkDone;
  GPUQueue.prototype.onSubmittedWorkDone = function (...args) {
    const promise = onSubmittedWorkDone.apply(this, args);
    poll();
    return promise;
  };

  const mapAsync = GPUBuffer.prototype.mapAsync;
  GPUBuffer.prototype.mapAsync = function (...args) {
    const promise = mapAsync.apply(this, args);
    poll();
    return promise;
  };
})();
`,je=`// transport for ggml-rpc between wasm instances, see cpp/wllama-rpc-transport.cpp
// this code runs in the main worker and in the pthread workers: on the client, ggml-rpc does its I/O in its own thread

// a channel links the client wasm to one server wasm, see cpp/wllama-rpc-transport.cpp
// int32 header: connection id, closed connection id, head and tail of the client->server and server->client rings,
// accepted connection id, and a flag set when the server is gone
const RPC_CONN = 0;
const RPC_CLOSED = 1;
const RPC_RING_IDX = [2, 3, 4, 5];
const RPC_ACCEPTED = 6;
const RPC_FAILED = 7;
const RPC_HEADER_BYTES = 64;
const RPC_WAIT_MS = 100;
const rpcChannels = {}; // port -> channel

// main worker: Module.wasmMemory; pthread worker: the emscripten global wasmMemory
const rpcHeapU8 = () =>
  new Uint8Array(
    (typeof wasmMemory !== 'undefined' ? wasmMemory : Module.wasmMemory).buffer
  );

const rpcSetChannels = (channels) => {
  for (const { port, sab, role } of channels) {
    const cap = (sab.byteLength - RPC_HEADER_BYTES) / 2; // power of 2
    const c2s = {
      head: 2,
      tail: 3,
      data: new Uint8Array(sab, RPC_HEADER_BYTES, cap),
    };
    const s2c = {
      head: 4,
      tail: 5,
      data: new Uint8Array(sab, RPC_HEADER_BYTES + cap, cap),
    };
    rpcChannels[port] = {
      hdr: new Int32Array(sab, 0, RPC_HEADER_BYTES / 4),
      cap,
      tx: role === 'client' ? c2s : s2c,
      rx: role === 'client' ? s2c : c2s,
      served: 0,
    };
  }
};

const rpcIsOpen = (ch, conn) =>
  Atomics.load(ch.hdr, RPC_CONN) === conn &&
  Atomics.load(ch.hdr, RPC_CLOSED) !== conn &&
  Atomics.load(ch.hdr, RPC_FAILED) === 0;

const rpcWakeAll = (hdr) => {
  for (const i of [RPC_CONN, ...RPC_RING_IDX, RPC_ACCEPTED]) {
    Atomics.notify(hdr, i);
  }
};

const _wllama_rpc_has = (port) => (rpcChannels[port] ? 1 : 0);

// server: wait for the next connection from the client
// the previous connection is done here, so the rings are reset here and not by the client:
// otherwise the server could still read the new connection's data for the previous one
const _wllama_rpc_accept = (port) => {
  const ch = rpcChannels[port];
  if (!ch) return 0;
  while (true) {
    const conn = Atomics.load(ch.hdr, RPC_CONN);
    if (conn > ch.served) {
      ch.served = conn;
      for (const i of RPC_RING_IDX) Atomics.store(ch.hdr, i, 0);
      Atomics.store(ch.hdr, RPC_ACCEPTED, conn);
      Atomics.notify(ch.hdr, RPC_ACCEPTED);
      return conn;
    }
    Atomics.wait(ch.hdr, RPC_CONN, conn, RPC_WAIT_MS);
  }
};

// client: start a new connection, and wait for the server to accept it (it resets the rings)
const _wllama_rpc_connect = (port) => {
  const ch = rpcChannels[port];
  if (!ch) return 0;
  const conn = Atomics.add(ch.hdr, RPC_CONN, 1) + 1;
  // the server can be waiting for data of the previous connection
  rpcWakeAll(ch.hdr);
  while (true) {
    if (Atomics.load(ch.hdr, RPC_FAILED) !== 0) return 0;
    const accepted = Atomics.load(ch.hdr, RPC_ACCEPTED);
    // a newer connection was accepted: this one is already closed
    if (accepted >= conn) return accepted === conn ? conn : 0;
    Atomics.wait(ch.hdr, RPC_ACCEPTED, accepted, RPC_WAIT_MS);
  }
};

// head and tail count bytes and wrap at 2^31, (head - tail) | 0 is still the used size
const _wllama_rpc_send = (port, conn, ptr, size) => {
  const ch = rpcChannels[port];
  const { hdr, cap, tx } = ch;
  let done = 0;
  while (done < size) {
    if (!rpcIsOpen(ch, conn)) return 0;
    const head = Atomics.load(hdr, tx.head);
    const tail = Atomics.load(hdr, tx.tail);
    const free = cap - ((head - tail) | 0);
    if (free === 0) {
      Atomics.wait(hdr, tx.tail, tail, RPC_WAIT_MS);
      continue;
    }
    const pos = head & (cap - 1);
    const n = Math.min(free, size - done, cap - pos);
    tx.data.set(rpcHeapU8().subarray(ptr + done, ptr + done + n), pos);
    Atomics.store(hdr, tx.head, (head + n) | 0);
    Atomics.notify(hdr, tx.head);
    done += n;
  }
  return 1;
};

const _wllama_rpc_recv = (port, conn, ptr, size) => {
  const ch = rpcChannels[port];
  const { hdr, cap, rx } = ch;
  let done = 0;
  while (done < size) {
    const head = Atomics.load(hdr, rx.head);
    const tail = Atomics.load(hdr, rx.tail);
    const used = (head - tail) | 0;
    if (used === 0) {
      if (!rpcIsOpen(ch, conn)) return 0;
      Atomics.wait(hdr, rx.head, head, RPC_WAIT_MS);
      continue;
    }
    const pos = tail & (cap - 1);
    const n = Math.min(used, size - done, cap - pos);
    rpcHeapU8().set(rx.data.subarray(pos, pos + n), ptr + done);
    Atomics.store(hdr, rx.tail, (tail + n) | 0);
    Atomics.notify(hdr, rx.tail);
    done += n;
  }
  return 1;
};

const _wllama_rpc_close = (port, conn) => {
  const ch = rpcChannels[port];
  if (!ch) return;
  Atomics.store(ch.hdr, RPC_CLOSED, conn);
  rpcWakeAll(ch.hdr);
};

// server: the wasm failed, so the client fails its pending and next calls instead of waiting forever
const rpcFailAll = () => {
  for (const ch of Object.values(rpcChannels)) {
    Atomics.store(ch.hdr, RPC_FAILED, 1);
    rpcWakeAll(ch.hdr);
  }
};

// pthread workers get the channels as their first message, see the Worker wrapper in llama-cpp.js
self.addEventListener('message', (e) => {
  if (e.data?.cmd === 'wllamaRpc') {
    rpcSetChannels(e.data.channels);
    e.stopImmediatePropagation();
  }
});
`,yn=new WeakMap,it=n=>yn.get(n),lt=class{isSupported(){var n;return typeof navigator<"u"&&"storage"in navigator&&!!((n=navigator.storage)!=null&&n.getDirectory)}read(n){return d(this,null,function*(){try{const t=yield(yield(yield se()).getFileHandle(n)).getFile();return yn.set(t,[wn,n]),t}catch{return null}})}write(n,e,r,t=0){return d(this,null,function*(){const a=yield Le(n,t),s=e.getReader();try{for(;;){const{done:o,value:i}=yield s.read();if(o)break;yield a.write(i)}}finally{yield a.close()}})}canWriteAt(){return!0}openWriter(n,e){return d(this,null,function*(){const r=yield Le(n,e);let t=Promise.resolve();const a=s=>t=t.then(s,s);return{write:(s,o)=>a(()=>r.writeAt(s,o)),close:()=>a(()=>r.close())}})}getSize(n){return d(this,null,function*(){try{return(yield(yield(yield se()).getFileHandle(n)).getFile()).size}catch{return-1}})}list(){return d(this,null,function*(){const n=yield se(),e=[];try{for(var r=tn(n.entries()),t,a,s;t=!(a=yield r.next()).done;t=!1){const[o,i]=a.value;if(i.kind==="file"){const l=yield i.getFile();e.push({key:o,size:l.size})}}}catch(o){s=[o]}finally{try{t&&(a=r.return)&&(yield a.call(r))}finally{if(s)throw s[0]}}return e})}delete(n){return d(this,null,function*(){try{yield(yield se()).removeEntry(n)}catch(e){if((e==null?void 0:e.name)!=="NotFoundError")throw e}})}},wn="cache";function se(){return d(this,null,function*(){return(yield navigator.storage.getDirectory()).getDirectoryHandle(wn,{create:!0})})}function Le(n,e){return d(this,null,function*(){const r=gn(at);let t,a;r.onmessage=o=>{o.data.ok?t(null):o.data.err&&a(o.data.err)},r.onerror=o=>{var i;return a==null?void 0:a((i=o.message)!=null?i:o)};const s=o=>new Promise((i,l)=>{t=i,a=l,r.postMessage(o,_n()?void 0:{transfer:"buf"in o&&o.buf?[o.buf.buffer]:[]})});return yield s({action:"open",filename:n,offset:e}),{write:o=>s({action:"write",buf:o}),writeAt:(o,i)=>s({action:"write-at",buf:i,pos:o}),close:()=>d(this,null,function*(){yield s({action:"close"}),r.terminate()})}})}var ct="fs.read_req",Oe="wllama_js",dt=`
if (!WebAssembly.Suspending) {
  // JSPI not available - stubs that keep the import/export tables valid.
  // Suspending wraps imports: identity is fine since async imports won't be called.
  WebAssembly.Suspending = function (fn) {
    // console.log(fn.toString());
    return fn;
  };
  // promising wraps exports: must return a Promise so ccall's ret.then() works.
  WebAssembly.promising = function (fn) {
    return function (...args) {
      try {
        return Promise.resolve(fn(...args));
      } catch (e) {
        return Promise.reject(e);
      }
    };
  };
}
`,me=class{constructor(n,e,r,t){m(this,"resources"),m(this,"logger"),m(this,"suppressNativeLog"),m(this,"taskQueue",[]),m(this,"taskId",1),m(this,"resultQueue",[]),m(this,"busy",!1),m(this,"exited",!1),m(this,"exitCtrl",new AbortController),m(this,"worker"),m(this,"multiThread"),m(this,"nbThread"),m(this,"useAsyncFile"),m(this,"fileBlobs",new Map),this.resources=n,this.nbThread=e,this.multiThread=e>0,this.logger=t,this.suppressNativeLog=r,this.useAsyncFile=oe(n.compat)}compileWasm(){return d(this,null,function*(){const n=this.resources.wasmPath,e=()=>fetch(n,{credentials:"same-origin",signal:this.exitCtrl.signal});if(typeof WebAssembly.compileStreaming=="function")try{return yield WebAssembly.compileStreaming(e())}catch(t){this.throwIfExited(),this.logger.warn(`wasm streaming compile failed: ${t}; falling back to ArrayBuffer instantiation`)}const r=yield e();if(!r.ok)throw new Error(`Failed to fetch wasm from ${n}`);return yield WebAssembly.compile(yield r.arrayBuffer())})}getModuleCode(n){return d(this,null,function*(){let e;if(this.resources.jsPath)if(this.resources.jsPath.code)e=this.resources.jsPath.code;else if(ce(this.resources.jsPath)){const r=yield fetch(this.resources.jsPath,{signal:this.exitCtrl.signal});if(!r.ok)throw new Error(`Failed to fetch worker code from ${this.resources.jsPath}`);e=yield r.text()}else throw new Error("No JS code provided for worker");else return this.getEmbeddedModuleCode(n);return e.includes("var Module")?e:(this.logger.warn('The worker JS has no emscripten code, using the JS embedded in the wasm file. The "worker" option of setCompat() is no longer needed.'),this.getEmbeddedModuleCode(n))})}getEmbeddedModuleCode(n){const e=WebAssembly.Module.customSections(n,Oe);if(e.length===0)throw new Error(`The wasm file "${this.resources.wasmPath}" does not contain the JS code ("${Oe}" section). Make sure the wasm file comes from the same version of wllama.`);return new TextDecoder().decode(e[0])}throwIfExited(){if(this.exited)throw new y("The model was unloaded","model_not_loaded")}moduleInit(n,e){return d(this,null,function*(){let r,t;try{r=yield this.compileWasm(),t=dt+(yield this.getModuleCode(r))}catch(c){throw this.throwIfExited(),c}this.throwIfExited(),this.resources.noWebGPU&&(t='try{Object.defineProperty(WorkerNavigator.prototype,"gpu",{get:()=>({requestAdapter:async()=>null})});}catch(e){}'+t);let a=t.replace("var Module","var ___Module");const s={pathConfig:{"wllama.wasm":this.resources.wasmPath},nbThread:this.nbThread,compat:this.resources.compat},o=[`const RUN_OPTIONS = ${JSON.stringify(s)};`,ot,`function wModuleInit() { ${a}; return Module; }`,je,st].join(`;

`);this.worker=gn(o),this.worker.onmessage=this.onRecvMsg.bind(this),this.worker.onerror=this.logger.error;const i=yield this.pushTask({verb:"module.init",args:[new Blob([je,`;
`,t],{type:"text/javascript"}),this.useAsyncFile,r,e],callbackId:this.taskId++}),l=[];for(const c of n){const f=!this.useAsyncFile,g=yield this.fileAlloc(c.name,c.blob.size,f,this.useAsyncFile?it(c.blob):void 0);l.push(A({id:g},c)),this.useAsyncFile&&this.fileBlobs.set(c.name,c.blob)}return this.useAsyncFile||(yield Promise.all(l.map(c=>this.fileWrite(c.id,c.blob)))),i})}wllamaStart(){return d(this,null,function*(){const n=yield this.pushTask({verb:"wllama.start",args:[],callbackId:this.taskId++});return this.parseResult(n)})}wllamaAction(n,e){return d(this,null,function*(){const r=Jn(e),t=yield this.pushTask({verb:"wllama.action",args:[n,r],callbackId:this.taskId++}),a=Hn(t);if(a._name==="erro_evt")throw new y(a.message,"inference_error");return a})}wllamaExit(){return d(this,null,function*(){this.worker&&this.worker.terminate(),this.exited=!0,this.exitCtrl.abort(),this.rejectAll(new y("The model was unloaded","model_not_loaded"))})}rpcServe(n,e){return d(this,null,function*(){yield this.pushTask({verb:"rpc.serve",args:[n,e],callbackId:this.taskId++})})}wllamaDebug(){return d(this,null,function*(){const n=yield this.pushTask({verb:"wllama.debug",args:[],callbackId:this.taskId++});return JSON.parse(n)})}fileAlloc(n,e,r,t){return d(this,null,function*(){return(yield this.pushTask({verb:"fs.alloc",args:[n,e,r,t],callbackId:this.taskId++})).fileId})}fileWrite(n,e){return d(this,null,function*(){const r=e.stream().getReader();let t=0;for(;;){const{done:a,value:s}=yield r.read();if(a)break;const o=s.byteLength;yield this.pushTask({verb:"fs.write",args:[n,s,t],callbackId:this.taskId++},[s.buffer]),t+=o}})}fileReadResponse(n,e,r){return d(this,null,function*(){var t;try{const a=this.fileBlobs.get(n);if(!a)throw new Error(`blob not found for name="${n}"`);const o=yield a.slice(e,e+r).arrayBuffer();this.worker.postMessage({verb:"fs.read_res",args:[o]},{transfer:[o]})}catch(a){this.logger.error("fileReadResponse failed, terminating worker:",a),(t=this.worker)==null||t.terminate(),this.worker=void 0,this.abort(`File read failed: ${a}`,a.stack||"")}})}parseResult(n){const e=JSON.parse(n);if(e&&e.error)throw new Je("Unknown error, please see console.log","");return e}pushTask(n,e){return new Promise((r,t)=>{if(this.exited){t(new y("The model was unloaded","model_not_loaded"));return}this.taskQueue.push({resolve:r,reject:t,param:n,buffers:e}),this.runTaskLoop()})}runTaskLoop(){return d(this,null,function*(){var n;if(!this.busy){for(this.busy=!0;;){const e=this.taskQueue.shift();if(!e)break;this.resultQueue.push(e),this.worker.postMessage(e.param,_n()?void 0:{transfer:(n=e.buffers)!=null?n:[]})}this.busy=!1}})}onRecvMsg(n){if(!n.data)return;const{verb:e,args:r}=n.data;if(e&&e.startsWith("console.")){if(this.suppressNativeLog)return;e.endsWith("debug")&&this.logger.debug(...r),e.endsWith("log")&&this.logger.log(...r),e.endsWith("warn")&&this.logger.warn(...r),e.endsWith("error")&&this.logger.error(...r);return}else if(e==="signal.abort"){const[o,i,l,c]=r;c&&this.logger.error(c);let f="",g=String(i).replace("Build with -sASSERTIONS for more info.","");o==="abort"?(g=`(ABORT) ${g}`,f=l.replace(/\|/g,`
`)):o==="exception"&&(f=l),this.logger.error(`Stack trace (${o}):
`+f),this.abort(g,f);return}if(e===ct){const[o,i,l]=r;this.fileReadResponse(o,i,l).catch(()=>{});return}const{callbackId:t,result:a,err:s}=n.data;if(t){const o=this.resultQueue.findIndex(i=>i.param.callbackId===t);if(o!==-1){const i=this.resultQueue.splice(o,1)[0];s?i.reject(s):i.resolve(a)}else this.logger.error(`Cannot find waiting task with callbackId = ${t}`)}}abort(n,e){this.rejectAll(new Je(n.length==0?"(unknown error)":n,e))}rejectAll(n){for(;this.resultQueue.length>0;){const e=this.resultQueue.pop();if(!e)break;e.reject(n)}for(;this.taskQueue.length>0;){const e=this.taskQueue.pop();if(!e)break;e.reject(n)}}},Me="https://huggingface.co",ut=["Q4_K_M","Q8_0"];function ft(n,e){return d(this,null,function*(){var r;const t=`${Me}/api/models/${n}/tree/main?recursive=true`,a={Accept:"application/json"};e&&(a.Authorization=`Bearer ${e}`);const s=yield fetch(t,{headers:a});if(!s.ok){let o=s.statusText;try{o=(r=(yield s.json()).error)!=null?r:o}catch{}throw new Error(`HF API error (${s.status}): ${o}`)}return s.json()})}function pe(n,e){const r=e.match(/^(.+)-(\d{5})-of-(\d{5})\.gguf$/i);if(!r)return e;const t=`${r[1]}-00001-of-${r[3]}.gguf`;return n.some(a=>a.path===t)?t:e}function De(n,e,r){const t=n.filter(a=>{if(a.type!=="file"||!a.path.toLowerCase().endsWith(".gguf"))return!1;const s=a.path.toLowerCase().includes("mmproj");return r?s:!s});if(t.length===0)return null;if(e){const a=e.toUpperCase(),s=t.find(o=>o.path.toUpperCase().includes(a));return s?pe(t,s.path):null}for(const a of ut){const s=t.find(o=>o.path.toUpperCase().includes(a));if(s)return pe(t,s.path)}return pe(t,t[0].path)}function ht(n){return d(this,null,function*(){const{repo:e,file:r,quant:t,mmprojFile:a,mmprojQuant:s,hfToken:o}=n,i=yield ft(e,o),l=r??De(i,t,!1);if(!l)throw new Error(`No GGUF file found in repo "${e}"`);const c={url:`${Me}/${e}/resolve/main/${l}`};if(a||s!==void 0){const f=a??De(i,s,!0);f&&(c.mmprojUrl=`${Me}/${e}/resolve/main/${f}`)}if(o){const f=new URLSearchParams({token:o});c.url+=`?${f}`,c.mmprojUrl&&(c.mmprojUrl+=`?${f}`)}return c})}function mt(n,e){return d(this,null,function*(){if(!n.includes("/resolve/"))return;const r=n.replace("/resolve/","/raw/");try{const a=(yield fetch(r,{headers:e}).then(s=>s.text())).match(/^oid sha256:([0-9a-f]{64})$/m);return a?a[1]:void 0}catch{return}})}function _e(n){return{algorithm:"SHA-256",value:n}}var pt=class{isSupported(){var n;return typeof navigator<"u"&&typeof((n=navigator.crossOriginStorage)==null?void 0:n.getFileHandle)=="function"}read(n){return d(this,null,function*(){try{return(yield navigator.crossOriginStorage.getFileHandle(_e(n))).getFile()}catch{return null}})}write(n,e){return d(this,null,function*(){const t=yield(yield navigator.crossOriginStorage.getFileHandle(_e(n),{create:!0,origins:"*"})).createWritable(),a=e.getReader();try{for(;;){const{done:s,value:o}=yield a.read();if(s)break;yield t.write(o)}}finally{yield t.close()}})}getSize(n){return d(this,null,function*(){try{return(yield(yield navigator.crossOriginStorage.getFileHandle(_e(n))).getFile()).size}catch{return-1}})}list(){return d(this,null,function*(){throw new Error("not implemented")})}delete(n){return d(this,null,function*(){throw new Error("not implemented")})}},_t=class{constructor(){m(this,"cos",new pt),m(this,"priv",new lt)}isSupported(){return this.priv.isSupported()}read(n,e){return d(this,null,function*(){if(e!=null&&e.sha256&&this.cos.isSupported()){const r=yield this.cos.read(e.sha256);if(r)return r}return this.priv.read(n)})}write(n,e,r,t=0){return d(this,null,function*(){if(r!=null&&r.sha256&&this.cos.isSupported()){if(t>0)throw new Error("COS backend cannot write at an offset");yield this.cos.write(r.sha256,e)}else yield this.priv.write(n,e,void 0,t)})}canWriteAt(n){return!(n!=null&&n.sha256&&this.cos.isSupported())}openWriter(n,e,r){if(!this.canWriteAt(r))throw new Error("COS backend cannot write at an offset");return this.priv.openWriter(n,e)}getSize(n,e){return d(this,null,function*(){if(e!=null&&e.sha256&&this.cos.isSupported()){const r=yield this.cos.getSize(e.sha256);if(r!==-1)return r}return this.priv.getSize(n)})}list(){return d(this,null,function*(){return this.priv.list()})}delete(n){return d(this,null,function*(){return this.priv.delete(n)})}},H="__metadata__",ee="__partial__",gt=5,yt=4,ge={partsMinSize:64*1024*1024,partSize:32*1024*1024,savePrefixEvery:256*1024*1024},wt="polyfill_for_older_version";function ye(n){if(n&&n.sha256)return{sha256:n.sha256}}var bt=class{constructor(n=[new _t]){m(this,"sb");for(const e of n)if(e.isSupported()){this.sb=e;return}throw new Error("No supported storage backend found")}getNameFromURL(n){return d(this,null,function*(){return be(n,"")})}write(n,e,r){return d(this,null,function*(){yield this.sb.write(n,e),yield this.writeMetadata(n,r)})}download(n){return d(this,arguments,function*(e,r={}){var t,a,s,o,i,l,c,f,g,b,u,h,x,_,p,w;const k=yield be(e,""),P=yield mt(e,(t=r.headers)!=null?t:{}),T=P?{sha256:P}:void 0,D=(o=(s=(a=this.sb).canWriteAt)==null?void 0:s.call(a,T))!=null?o:!1;let S=0,W="";const U=yield this.sb.getSize(k,T);if(U!==-1){const C=yield this.readMetadata(k);if((C==null?void 0:C.originalURL)===e&&C.originalSize===U){const z=A(A({},C),(i=r.metadataAdditional)!=null?i:{});JSON.stringify(z)!==JSON.stringify(C)&&(yield this.writeMetadata(k,z));return}const N=C?null:yield this.readMetadata(`${ee}${k}`),V=Math.min((l=N==null?void 0:N.contiguous)!=null?l:U,U);if(D&&(N==null?void 0:N.originalURL)===e&&Ge(N.etag)&&V<N.originalSize)S=V,W=N.etag;else{const z=yield fetch(e,A({method:"HEAD"},r.headers?{headers:r.headers}:{})),G=parseInt((c=z.headers.get("content-length"))!=null?c:"0",10),re=Be(z.headers.get("etag")),de=(N==null?void 0:N.contiguous)===void 0||N.contiguous===G;if(G>0&&G===U&&de){yield this.writeMetadata(k,A({originalURL:e,originalSize:G,etag:re,sha256:P},(f=r.metadataAdditional)!=null?f:{}));return}yield this.sb.delete(k),yield this.sb.delete(`${H}${k}`)}}const O=(g=r.retries)!=null?g:gt,j=r.progressCallback;let $=0,v=0,E=0,q=S,L=S>0,I=S,R=D;const M=ze(r.headers);for(;;){let C=!1;try{const N=yield fetch(e,A({headers:A(A({},M),S>0||R?{Range:`bytes=${S}-`}:{})},r.signal?{signal:r.signal}:{}));if(N.status===416&&S>0){S=0,L=!1;continue}if(!N.ok||!N.body)throw new We(`Failed to fetch ${e}: HTTP ${N.status}`);const V=(b=N.headers.get("etag"))!=null?b:"",z=we(N);if(S>0){if(!(N.status===206&&V===W&&(z==null?void 0:z.start)===S)&&(S=0,L=!1,N.status===206)){yield N.body.cancel();continue}}else if(N.status===206&&!z){if(yield N.body.cancel(),!R)throw new Error(`A partial response that cannot be checked: ${e}`);R=!1;continue}else if(N.status===206&&z&&z.start!==0)throw yield N.body.cancel(),new Error(`Wrong range from the server: ${e}`);W=V,$=N.status===206?(u=z==null?void 0:z.total)!=null?u:0:parseInt((h=N.headers.get("content-length"))!=null?h:"0",10),L=D&&Ge(W)&&$>0,L&&S===0&&(yield this.sb.delete(k),yield this.writeMetadata(`${ee}${k}`,{originalURL:e,originalSize:$,etag:W})),v=S;const G=(x=r.connections)!=null?x:yt;if(L&&N.status===206&&G>1&&$-S>=ge.partsMinSize&&this.sb.openWriter){let Q=0;if(yield this.downloadParts({url:e,fileKey:k,hint:T,response:N,offset:S,total:$,etag:W,connections:G,options:r,onBytes:X=>{v+=X;const Z=Date.now();j&&Z-Q>100&&(Q=Z,j({loaded:v,total:$}))},onPrefix:X=>I=X}),j==null||j({loaded:v,total:$}),v<$)throw new Error(`Incomplete download: ${v} of ${$} bytes`);break}let re=0;const de=new TransformStream({transform(Q,X){if(v+=Q.byteLength,j){const Z=Date.now();Z-re>100&&(re=Z,j({loaded:v,total:$}))}X.enqueue(Q)},flush(){j==null||j({loaded:v,total:$||v})}});if(C=!0,yield this.sb.write(k,N.body.pipeThrough(de),T,S),$>0&&v<$)throw new Error(`Incomplete download: ${v} of ${$} bytes`);break}catch(N){if(N instanceof We||((_=r.signal)==null?void 0:_.aborted)||(N==null?void 0:N.name)==="QuotaExceededError"||(N==null?void 0:N.name)==="NoModificationAllowedError")throw N;const z=L?yield this.sb.getSize(k,T):0,G=Math.min(z,C?v:I);if(I=G,G>q?(E=0,q=G):E++,O===0||E>O)throw N;S=Math.max(G,0),E>0&&(yield Kn(1e3*En(2,E-1)),(p=r.signal)==null||p.throwIfAborted())}}const F=A({originalURL:e,originalSize:$||v,etag:Be(W)},(w=r.metadataAdditional)!=null?w:{});P&&(F.sha256=P),yield this.writeMetadata(k,F),yield this.sb.delete(`${H}${ee}${k}`)})}downloadParts(n){return d(this,null,function*(){var e,r,t,a;const{url:s,fileKey:o,offset:i,total:l,etag:c}=n,f=ge.partSize,g=Math.ceil((l-i)/f),b=v=>[i+v*f,Math.min(l,i+(v+1)*f)];let u=Promise.resolve();const h=v=>u=u.then(()=>this.writeMetadata(`${ee}${o}`,{originalURL:s,originalSize:l,etag:c,contiguous:v}));yield h(i),n.onPrefix(i);const x=yield this.sb.openWriter(o,i,n.hint),_=new AbortController,p=()=>_.abort();(e=n.options.signal)==null||e.addEventListener("abort",p);const w=new Array(g).fill(!1);let k=0,P=i;const T=v=>d(this,null,function*(){for(w[v]=!0;k<g&&w[k];)k++;const E=Math.min(l,i+k*f);n.onPrefix(E),E-P>=ge.savePrefixEvery&&(P=E,yield h(E))}),D=(v,E,q)=>d(this,null,function*(){const L=v.getReader(),I=()=>L.cancel().catch(()=>{});_.signal.addEventListener("abort",I);let R=E;try{for(;R<q;){const{done:M,value:F}=yield L.read();if(M&&_.signal.aborted)throw new DOMException("Aborted","AbortError");if(M)throw new Error(`Incomplete part: ${R} of ${q} bytes`);const C=Math.min(F.byteLength,q-R);yield x.write(R,F.subarray(0,C)),R+=C,n.onBytes(C)}}finally{_.signal.removeEventListener("abort",I),L.cancel().catch(()=>{})}});let S=1;const W=()=>d(this,null,function*(){for(var v,E,q,L;S<g;){const I=S++,[R,M]=b(I),F=yield fetch(s,{headers:B(A({},ze(n.options.headers)),{Range:`bytes=${R}-${M-1}`}),signal:_.signal});if(F.status!==206||!F.body||((v=F.headers.get("etag"))!=null?v:"")!==c||((E=we(F))==null?void 0:E.start)!==R||((q=we(F))==null?void 0:q.total)!==l)throw(L=F.body)==null||L.cancel().catch(()=>{}),new Error(`The file changed on the server or the range is not supported: ${s}`);yield D(F.body,R,M),yield T(I)}}),O=[d(this,null,function*(){yield D(n.response.body,...b(0)),yield T(0),yield W()}),...Array.from({length:n.connections-1},W)].map(v=>v.catch(E=>{throw _.abort(),E})),j=yield Promise.allSettled(O);(r=n.options.signal)==null||r.removeEventListener("abort",p),yield x.close();const $=j.flatMap(v=>v.status==="rejected"?[v.reason]:[]);if($.length>0)throw(t=n.options.signal)!=null&&t.aborted?n.options.signal.reason:(a=$.find(v=>(v==null?void 0:v.name)!=="AbortError"))!=null?a:$[0]})}open(n){return d(this,null,function*(){const e=ye(yield this.getMetadata(n)),r=yield this.sb.read(n,e);if(r)return r;const t=yield be(n,""),a=ye(yield this.getMetadata(t));return this.sb.read(t,a)})}getSize(n){return d(this,null,function*(){const e=ye(yield this.getMetadata(n));return this.sb.getSize(n,e)})}getMetadata(n){return d(this,null,function*(){const e=yield this.readMetadata(n);if(e)return e;const r=yield this.sb.getSize(n);return r>0?{etag:wt,originalSize:r,originalURL:""}:null})}readMetadata(n){return d(this,null,function*(){const e=yield this.sb.read(`${H}${n}`);if(!e)return null;try{return yield new Response(e).json()}catch{return null}})}list(){return d(this,null,function*(){const n=yield this.sb.list(),e={};for(const{key:t}of n)if(t.startsWith(H)){const a=yield this.sb.read(t);if(a){const s=yield new Response(a).json().catch(()=>null);e[t.slice(H.length)]=s}}const r=[];for(const{key:t,size:a}of n)t.startsWith(H)||r.push({name:t,size:a,metadata:e[t]||{originalSize:a,originalURL:"",etag:""}});return r})}clear(){return d(this,null,function*(){yield this.deleteMany(()=>!0)})}delete(n){return d(this,null,function*(){const e=yield this.getNameFromURL(n);yield this.deleteMany(r=>r.name===n||r.name===e)})}deleteMany(n){return d(this,null,function*(){const e=yield this.list();for(const r of e)n(r)&&(yield this.sb.delete(r.name),yield this.sb.delete(`${H}${r.name}`),yield this.sb.delete(`${H}${ee}${r.name}`))})}writeMetadata(n,e){return d(this,null,function*(){const r=new Blob([JSON.stringify(e)],{type:"text/plain"});yield this.sb.write(`${H}${n}`,r.stream())})}},bn=bt,We=class extends Error{};function ze(n){return Object.fromEntries(Object.entries(n??{}).filter(([e])=>e.toLowerCase()!=="range"))}function Be(n){return(n||"").replace(/[^A-Za-z0-9]/g,"")}function Ge(n){return!!n&&!n.startsWith("W/")}function we(n){var e;const r=/^bytes (\d+)-\d+\/(\d+|\*)$/.exec((e=n.headers.get("content-range"))!=null?e:"");return r?{start:parseInt(r[1],10),total:r[2]==="*"?0:parseInt(r[2],10)}:null}function be(n,e){return d(this,null,function*(){const r=yield crypto.subtle.digest("SHA-1",new TextEncoder().encode(n)),a=Array.from(new Uint8Array(r)).map(s=>s.toString(16).padStart(2,"0")).join("");return`${e}${a}_${n.split("/").pop()}`})}var vt=3,Ne=class{constructor(n,e,r,t,a={}){m(this,"modelManager"),m(this,"url"),m(this,"mmprojUrl"),m(this,"draftUrl"),m(this,"loraUrls"),m(this,"size"),m(this,"files");var s;this.modelManager=n,this.url=e,this.mmprojUrl=r,this.draftUrl=a.draftUrl,this.loraUrls=(s=a.loraUrls)!=null?s:[],t?(this.files=this.getAllFiles(t),this.size=ue(this.files.map(o=>o.metadata.originalSize))):(this.files=[],this.size=0)}open(){return d(this,null,function*(){if(this.size===-1)throw new y("Model is deleted from the cache; Call ModelManager.downloadModel to re-download the model","load_error");const n=[];for(const e of this.files){const r=yield this.modelManager.cacheManager.open(e.name);if(!r)throw new Error(`Failed to open file ${e.name}; Hint: the model may be invalid, please refresh it`);n.push(r)}return n})}validate(){const n=this.getAllUrls().length;if(this.size===-1)return"deleted";if(this.size<16||this.files.length!==n)return"invalid";for(const e of this.files)if(!e.metadata||e.metadata.originalSize!==e.size)return"invalid";return"valid"}refresh(){return d(this,arguments,function*(n={}){var e;const r=this.getAllUrls(),t=r.map((c,f)=>({url:c,index:f}));this.modelManager.logger.debug("Downloading model files:",r);const a=(e=this.modelManager.params.parallelDownloads)!=null?e:vt,s=yield this.getTotalDownloadSize(r),o=[],i=()=>d(this,null,function*(){for(;t.length>0;){const c=t.shift();if(!c)break;yield this.modelManager.cacheManager.download(c.url,B(A({},n),{metadataAdditional:{originalURL:c.url,mmprojURL:this.mmprojUrl,draftURL:this.draftUrl,loraURLs:this.loraUrls.length?this.loraUrls:void 0},progressCallback:({loaded:f})=>{var g;o[c.index]=f,(g=n.progressCallback)==null||g.call(n,{loaded:ue(o),total:s})}}))}}),l=[];for(let c=0;c<a;c++)l.push(i()),o.push(0);if(yield Promise.all(l),this.files=this.getAllFiles(yield this.modelManager.cacheManager.list()),this.files.length!==r.length)throw new Error(`Model file not found after download: ${this.url}`);this.size=this.files.reduce((c,f)=>c+f.metadata.originalSize,0)})}remove(){return d(this,null,function*(){this.files=this.getAllFiles(yield this.modelManager.cacheManager.list()),yield this.modelManager.cacheManager.deleteMany(n=>!!this.files.find(e=>e.name===n.name)),this.size=-1})}getAllUrls(){const n=[...vn.parseModelUrl(this.url)];return this.mmprojUrl&&n.push(this.mmprojUrl),this.draftUrl&&n.push(this.draftUrl),n.push(...this.loraUrls),[...new Set(n)]}getAllFiles(n){const e=[];for(const r of this.getAllUrls()){const t=n.find(a=>a.metadata.originalURL===r);t&&e.push(t)}return e}getTotalDownloadSize(n){return d(this,null,function*(){const r=(yield Promise.all(n.map(t=>fetch(t,{method:"HEAD"})))).map(t=>Number(t.headers.get("content-length")||"0"));return ue(r)})}},vn=class kn{constructor(e={}){m(this,"cacheManager"),m(this,"params"),m(this,"logger"),this.cacheManager=e.cacheManager||new bn,this.params=e,this.logger=e.logger||console}static parseModelUrl(e){var r;if(Array.isArray(e))return e;const t=/-(\d{5})-of-(\d{5})\.gguf(?:\?.*)?$/,a=e.match(/\.gguf(\?.*)?$/),s=(r=a==null?void 0:a[1])!=null?r:"",o=e.match(t);if(!o)return[e];const i=e.replace(t,""),l=o[2];return Array.from({length:Number(l)},(f,g)=>(g+1).toString().padStart(5,"0")).map(f=>`${i}-${f}-of-${l}.gguf${s}`)}getModels(){return d(this,arguments,function*(e={}){var r;const t=yield this.cacheManager.list();let a=[];for(const s of t){if(!s.metadata.originalURL)continue;const o=kn.parseModelUrl(s.metadata.originalURL),i=s.metadata.mmprojURL,l=o.length===1||o[0]===s.metadata.originalURL,c=s.metadata.originalURL===s.metadata.draftURL||!!((r=s.metadata.loraURLs)!=null&&r.includes(s.metadata.originalURL));l&&!c&&a.push(new Ne(this,s.metadata.originalURL,i,t,{draftUrl:s.metadata.draftURL,loraUrls:s.metadata.loraURLs}))}return e.includeInvalid||(a=a.filter(s=>s.validate()==="valid")),a})}downloadModel(e){return d(this,arguments,function*(r,t={}){const a=ce(r)?{url:r}:r;if(!nt(a.url))throw new y(`Invalid model URL: ${a.url}; URL must ends with ".gguf"`,"download_error");const s=new Ne(this,a.url,a.mmprojUrl,void 0,{draftUrl:a.draftUrl,loraUrls:a.loraUrls});return s.validate()!=="valid"&&(yield s.refresh(t)),s})}getModelOrDownload(e){return d(this,arguments,function*(r,t={}){var a;const s=yield this.getModels(),o=(l,c)=>l.length===c.length&&l.every((f,g)=>f===c[g]),i=s.find(l=>{var c;return l.url===r.url&&l.mmprojUrl===r.mmprojUrl&&l.draftUrl===r.draftUrl&&o(l.loraUrls,(c=r.loraUrls)!=null?c:[])});return i?((a=t.progressCallback)==null||a.call(t,{loaded:i.size,total:i.size}),i):this.downloadModel(r,t)})}clear(){return d(this,null,function*(){yield this.cacheManager.clear()})}},He={wasm:"https://cdn.jsdelivr.net/npm/@wllama/wllama-compat@4.0.0/wasm/wllama.wasm"};B(A({},console),{debug:()=>{}});var y=class extends Error{constructor(n,e="unknown_error"){super(n),m(this,"type"),this.type=e}},ae=class extends Error{constructor(){super("Operation aborted"),m(this,"name","AbortError")}},Je=class extends Error{constructor(n,e){super(n),m(this,"name","RuntimeError"),m(this,"stack"),this.stack=e}},kt=n=>{const e=new Int16Array(n.length);for(let a=0;a<n.length;a++)e[a]=Math.max(-1,Math.min(1,n[a]))*32767;const r=new Uint8Array(e.buffer);let t="";for(let a=0;a<r.length;a+=32768)t+=String.fromCharCode(...r.subarray(a,a+32768));return btoa(t)},Mt=8,Nt=20,St=class{constructor(n,e){this.proxy=n,this.reqId=e,m(this,"closed",!1),m(this,"pending",[]),m(this,"wakeUp",()=>{}),m(this,"sent",!1)}send(n){return d(this,null,function*(){if(!(yield this.proxy.wllamaAction("realtime_send",{_name:"rtsd_req",req_id:this.reqId,data_json:JSON.stringify(n)})).success)throw new y("Realtime session is closed","inference_error");this.sent=!0,this.wakeUp()})}appendAudio(n){return d(this,null,function*(){yield this.send({type:"input_audio_buffer.append",audio:kt(n)})})}events(){return Ae(this,null,function*(){let n=0;for(;this.pending.length>0||!this.closed;){if(this.pending.length>0){yield this.pending.shift();continue}const e=yield new K(this.proxy.wllamaAction("get_result",{_name:"gres_req",req_id:this.reqId}));e.has_more||(this.closed=!0),this.sent&&(this.sent=!1,n=0),e.data_json?(n=0,this.pending.push(...JSON.parse(e.data_json))):++n>Mt&&(yield new K(new Promise(r=>{const t=setTimeout(r,Nt);this.wakeUp=()=>{clearTimeout(t),r()}})))}})}close(){return d(this,null,function*(){this.closed||(this.closed=!0,this.pending=[],this.wakeUp(),yield this.proxy.wllamaAction("cancel",{_name:"cncl_req",req_id:this.reqId}))})}},Mn=class Se{constructor(e,r={}){m(this,"cacheManager"),m(this,"modelManager"),m(this,"compat",null),m(this,"proxy",null),m(this,"rpcWorkers",[]),m(this,"exitCount",0),m(this,"config"),m(this,"pathConfig"),m(this,"useMultiThread",!1),m(this,"nbThreads",1),m(this,"useEmbeddings",!1),m(this,"useRerank",!1),m(this,"loadedContextInfo",null),m(this,"seed"),m(this,"bosToken",-1),m(this,"eosToken",-1),m(this,"eotToken",-1),m(this,"eogTokens",new Set),m(this,"addBosToken",!1),m(this,"addEosToken",!1),m(this,"mediaMarker"),m(this,"chatTemplate"),m(this,"metadata"),m(this,"hasEncoder",!1),m(this,"decoderStartToken",-1),m(this,"chatTemplateKwargs",{});var t,a,s;if(Zn(),!e)throw new y("AssetsPathConfig is required");this.pathConfig=e,this.config=r,this.cacheManager=(t=r.cacheManager)!=null?t:new bn,this.modelManager=(s=r.modelManager)!=null?s:new vn({cacheManager:this.cacheManager,logger:(a=r.logger)!=null?a:console,parallelDownloads:r.parallelDownloads,allowOffline:r.allowOffline}),this.setCompat("default")}logger(){var e;return(e=this.config.logger)!=null?e:console}checkModelLoaded(){if(!this.isModelLoaded())throw new y("loadModel() is not yet called","model_not_loaded")}static getLibllamaVersion(){return he}setCompat(e,r){this.compat=e==="default"?He:e}isModelLoaded(){return!!this.proxy&&!!this.metadata}getBOS(){return this.bosToken}getEOS(){return this.eosToken}getEOT(){return this.eotToken}isTokenEOG(e){return e===this.eosToken||e===this.eotToken||this.eogTokens.has(e)}getDecoderStartToken(){return this.decoderStartToken}getModelMetadata(){return this.checkModelLoaded(),this.metadata}isMultithread(){return this.checkModelLoaded(),this.useMultiThread}getNumThreads(){return this.checkModelLoaded(),this.useMultiThread?this.nbThreads:1}isEncoderDecoderArchitecture(){return this.checkModelLoaded(),this.hasEncoder}mustAddBosToken(){return this.checkModelLoaded(),this.addBosToken}mustAddEosToken(){return this.checkModelLoaded(),this.addEosToken}getChatTemplate(){var e;return this.checkModelLoaded(),(e=this.chatTemplate)!=null?e:null}isSupportWebGPU(){return Fe()}loadModelFromUrl(e){return d(this,arguments,function*(r,t={}){var a;const s=ce(r)?{url:r}:r,i=((a=t.useCache)!=null?a:!0)?yield this.modelManager.getModelOrDownload(s,t):yield this.modelManager.downloadModel(s,t);return yield this.loadModel(i,t)})}loadModelFromHF(e){return d(this,arguments,function*(r,t={}){const a=yield ht(r);return yield this.loadModelFromUrl(a,t)})}loadModel(e){return d(this,arguments,function*(r,t={}){var a,s,o,i,l,c,f,g,b,u,h,x,_;let p;if(r instanceof Ne){const M=r;p=yield M.open();const F=M.draftUrl?M.files.findIndex(C=>C.metadata.originalURL===M.draftUrl):-1;if(F>=0){const[C]=p.splice(F,1);t=B(A({},t),{spec_draft_model:(a=t.spec_draft_model)!=null?a:C})}}else p=[...r];if(p.some(M=>M.size===0))throw new y("Input model (or splits) must be non-empty Blob or File","load_error");if(!this.pathConfig.default)throw new y('"default" is missing from pathConfig',"load_error");if(this.proxy)throw new y("Module is already initialized","load_error");const w=yield Ie(),k=Math.floor((navigator.hardwareConcurrency||1)/2),P=(s=t.n_threads)!=null?s:k;this.nbThreads=P,this.useMultiThread=w&&P>1;const T=((o=t.lora_adapters)!=null?o:[]).map(M=>A({},M)),D=T.flatMap(M=>M.blob?[M.blob]:[]);let S;try{S=yield Vn(p,t.spec_draft_model instanceof Blob?t.spec_draft_model:void 0,D)}catch(M){throw new y(M.message,"load_error")}let W=0;const U=[...T.map(M=>{var F;const C=M.blob?`/models/${S.loras[W++].name}`:M.path;if(!C)throw new y("A LoRA adapter needs a path or a blob","load_error");return{path:C,scale:(F=M.scale)!=null?F:1}}),...S.loras.slice(D.length).map(M=>({path:`/models/${M.name}`,scale:1}))],O=this.getWorkerResources();t.n_gpu_layers===0?O.noWebGPU=!0:fe()&&Fe()&&(O.compat||le())&&this.logger().warn("WebGPU on Firefox is slower than on other browsers, due to a Firefox bug (https://bugzilla.mozilla.org/show_bug.cgi?id=1870699). wllama works around most of it, see https://github.com/ngxson/wllama/issues/296");const j=this.pickRpcWorkers(t,O),$=t.rpc_workers===void 0?this.autoRpcMemMax(S.llm,O):void 0;this.proxy=new me(O,this.useMultiThread?P:0,(i=this.config.suppressNativeLog)!=null?i:!1,this.logger());let v=(l=t.log_level)!=null?l:2;this.config.suppressNativeLog&&(v=9999);const E=this.proxy,q=[],L=()=>d(this,null,function*(){if(this.proxy===E)yield this.exit();else{yield E.wllamaExit();for(const M of q)yield M.wllamaExit()}});let I;try{const M=yield this.startRpcWorkers(j,O,q);yield E.moduleInit(S.all,M),this.logger().debug("Calling wllamaStart...");const F=yield E.wllamaStart();if(!F.success)throw new y(`Error while calling start function, result = ${F}`);if(yield this.checkWasmVersion(F.version),this.logger().debug("Loading model..."),I=yield E.wllamaAction("load",{_name:"load_req",log_level:v,use_mmap:!oe(O.compat),use_mlock:!1,n_gpu_layers:(c=t.n_gpu_layers)!=null?c:99999,token_embd_on_gpu:(f=t.token_embd_on_gpu)!=null?f:!0,rpc_mem_max:$,n_ctx:(g=t.n_ctx)!=null?g:1024,n_threads:this.useMultiThread?P:1,n_ctx_auto:!1,mmproj_path:S.mmproj?`/models/${hn}`:void 0,model_paths:S.llm.map(C=>`models/${C.name}`),embeddings:t.embeddings,offload_kqv:t.offload_kqv,n_batch:t.n_batch,n_ubatch:t.n_ubatch,pooling_type:t.pooling_type,rope_scaling_type:t.rope_scaling_type,rope_freq_base:t.rope_freq_base,rope_freq_scale:t.rope_freq_scale,yarn_ext_factor:t.yarn_ext_factor,yarn_attn_factor:t.yarn_attn_factor,yarn_beta_fast:t.yarn_beta_fast,yarn_beta_slow:t.yarn_beta_slow,yarn_orig_ctx:t.yarn_orig_ctx,cache_type_k:t.cache_type_k,cache_type_v:t.cache_type_v,n_parallel:(b=t.n_parallel)!=null?b:4,kv_unified:(u=t.kv_unified)!=null?u:!0,flash_attn:t.flash_attn,swa_full:t.swa_full,chat_template:t.chat_template,jinja:t.jinja,reasoning:t.reasoning,image_min_tokens:t.image_min_tokens,image_max_tokens:t.image_max_tokens,warmup:t.warmup,no_kv_offload:t.no_kv_offload,mmproj_offload:t.mmproj_offload,cont_batching:t.cont_batching,n_keep:t.n_keep,ctx_shift:t.ctx_shift,cache_idle_slots:t.cache_idle_slots,n_cache_reuse:t.n_cache_reuse,lora_paths:U.length?U.map(C=>C.path):void 0,lora_scales:U.length?U.map(C=>{var N;return(N=C.scale)!=null?N:1}):void 0,lora_init_without_apply:t.lora_init_without_apply,spec_draft_model:S.draft?`/models/${mn}`:t.spec_draft_model,spec_draft_ngl:t.spec_draft_ngl,spec_draft_n_max:t.spec_draft_n_max,spec_draft_n_min:t.spec_draft_n_min,spec_draft_p_min:t.spec_draft_p_min,spec_draft_threads:t.spec_draft_threads,spec_draft_threads_batch:t.spec_draft_threads_batch,spec_type:(x=t.spec_type)!=null?x:(h=S.draft)==null?void 0:h.spec_type,spec_ngram_simple_size_n:t.spec_ngram_simple_size_n,spec_ngram_simple_size_m:t.spec_ngram_simple_size_m,spec_ngram_simple_min_hits:t.spec_ngram_simple_min_hits,spec_ngram_mod_n_min:t.spec_ngram_mod_n_min,spec_ngram_mod_n_max:t.spec_ngram_mod_n_max,spec_ngram_mod_n_match:t.spec_ngram_mod_n_match,kv_overrides_keys:t.kv_overrides?Object.keys(t.kv_overrides):void 0,kv_overrides_vals:t.kv_overrides?Object.values(t.kv_overrides):void 0,reasoning_budget_tokens:t.reasoning_budget_tokens,reasoning_budget_message:t.reasoning_budget_message,reasoning_format:t.reasoning_format,skip_chat_parsing:t.skip_chat_parsing,prefill_assistant:t.prefill_assistant}),!I.success&&!I.n_rpc_workers)throw new y("Failed to load model","load_error")}catch(M){throw yield L(),M}if(!I.success){this.logger().debug(`The model does not fit in one wasm instance, using ${I.n_rpc_workers} rpc workers`);const M=this.exitCount;if(yield L(),this.exitCount!==M+1)throw new y("exit() was called while the model was loading","load_error");return yield this.loadModel(p,B(A({},t),{rpc_workers:I.n_rpc_workers}))}const R=B(A({},I),{metadata:{}});for(let M=0;M<I.metadata_key.length;M++)R.metadata[I.metadata_key[M]]=I.metadata_val[M];this.seed=t.seed,this.bosToken=R.token_bos,this.eosToken=R.token_eos,this.eotToken=R.token_eot,this.useEmbeddings=!!t.embeddings,this.useRerank=t.pooling_type=="rank",this.metadata={hparams:{nVocab:R.n_vocab,nCtxTrain:R.n_ctx_train,nEmbd:R.n_embd,nLayer:R.n_layer},meta:R.metadata},this.hasEncoder=!!R.has_encoder,this.decoderStartToken=R.token_decoder_start,this.addBosToken=R.add_bos_token,this.addEosToken=R.add_eos_token,this.chatTemplate=R.metadata["tokenizer.chat_template"],this.loadedContextInfo=R,this.eogTokens=new Set(R.list_tokens_eog),this.mediaMarker=R.media_marker,this.chatTemplateKwargs=(_=t.default_template_kwargs)!=null?_:{},this.logger().debug({loadedCtxInfo:R})})}getLoadedContextInfo(){if(this.checkModelLoaded(),!this.loadedContextInfo)throw new y("Loaded context info is not available");return A({},this.loadedContextInfo)}createEmbedding(e){return d(this,null,function*(){if(this.checkModelLoaded(),!this.useEmbeddings)throw new y("Embeddings is not enabled. Please set it via LoadModelParams.embeddings");if(e.embd_normalize!==void 0&&(!Number.isInteger(e.embd_normalize)||e.embd_normalize<-1))throw new y("embd_normalize must be an integer >= -1","inference_error");const{input:r,files:t}=this.prepareEmbeddingInput(e.input),a=yield this.proxy.wllamaAction("embedding",{_name:"embd_req",data_json:JSON.stringify(B(A({},e),{input:r})),files:t.map(s=>new Uint8Array(s))});if(!a.success)throw new y(a.message||"Model failed to start inference","inference_error");return yield this.getResponse(e,!1,a.req_id)})}createRerank(e){return d(this,null,function*(){var r,t;if(this.checkModelLoaded(),!this.useEmbeddings||!this.useRerank)throw new y("Rerank is not enabled. Please set it via LoadModelParams: embeddings = true and pooling_type = rank");const a=(r=e.top_n)!=null?r:e.documents.length;let s=0;const o=[];for(let i=0;i<e.documents.length;i++){const l=yield this.proxy.wllamaAction("rerank",{_name:"rrnk_req",data_json:JSON.stringify({query:e.query,document:e.documents[i]})});if(!l.success)throw new y("Model failed to start reranking","inference_error");const{score:c,tokens_evaluated:f}=yield this.getSingleResult(l.req_id,"reranking");s+=f,o.push({index:i,score:c})}return o.sort((i,l)=>l.score-i.score),{model:(t=this.getModelMetadata().meta["general.name"])!=null?t:"",object:"list",usage:{prompt_tokens:s,total_tokens:s},results:o.slice(0,a).map(({index:i,score:l})=>({index:i,relevance_score:l}))}})}createSystemOne(e){return d(this,null,function*(){this.checkModelLoaded();const r=yield this.proxy.wllamaAction("systemone",{_name:"sys1_req",data_json:JSON.stringify(e)});if(!r.success)throw new y("Model failed to start systemone","inference_error");return yield this.getSingleResult(r.req_id,"systemone")})}createSpeech(e){return d(this,null,function*(){this.checkModelLoaded();const r=this.getSpeechChunks(e,this.proxy);if(e.stream)return r;try{for(var t=tn(r),a,s,o;a=!(s=yield t.next()).done;a=!1){const i=s.value;if(i.final)return{audio:i.audio,sample_rate:i.sample_rate}}}catch(i){o=[i]}finally{try{a&&(s=t.return)&&(yield s.call(t))}finally{if(o)throw o[0]}}throw new y("No speech result received","inference_error")})}createTranscription(e){return d(this,null,function*(){if(this.checkModelLoaded(),!this.supportInputModality("audio"))throw new y("Audio input is not supported by the loaded model","inference_error");if(e.stream&&e.onData)yield this.createCompletionImpl(e);else return e.stream?yield this.createCompletionGenerator(e):yield this.createCompletionImpl(B(A({},e),{stream:!1}))})}createRealtimeSession(){return d(this,arguments,function*(e={}){this.checkModelLoaded();const r=this.seed!==void 0?{seed:this.seed}:{},t=yield this.proxy.wllamaAction("realtime_start",{_name:"rtst_req",data_json:JSON.stringify(A(A({},r),e))});if(!t.success)throw new y(t.message||"Model failed to start realtime session","inference_error");return new St(this.proxy,t.req_id)})}createChatCompletion(e){return d(this,null,function*(){var r;if(Object.keys(this.chatTemplateKwargs).length>0&&(e=B(A({},e),{chat_template_kwargs:A(A({},this.chatTemplateKwargs),(r=e.chat_template_kwargs)!=null?r:{})})),e.stream&&e.onData)yield this.createCompletionImpl(e);else return e.stream?yield this.createCompletionGenerator(e):yield this.createCompletionImpl(B(A({},e),{stream:!1}))})}createCompletion(e){return d(this,null,function*(){if(e.stream&&e.onData)yield this.createCompletionImpl(e);else return e.stream?yield this.createCompletionGenerator(e):yield this.createCompletionImpl(B(A({},e),{stream:!1}))})}createCompletionImpl(e){return d(this,null,function*(){this.checkModelLoaded();const r=!!e.stream,t=!!e.messages,a=!!e.file,s={};this.seed!==void 0&&(s.seed=this.seed);let o=[];if(a){const l=e,{file:c}=l,f=Re(l,["file"]);o=[c];const g={};for(const b of["stream","max_tokens","temperature"])f[b]!==void 0&&(g[b]=String(f[b]));e=A(A({},f),g)}if(t){const l=this.prepareMultimodalInput(e);e=l.params,o=l.files}const i=yield this.proxy.wllamaAction("completion",{_name:"cmpl_req",is_chat:t,is_asr:a,data_json:JSON.stringify(A(A({},e),s)),files:o.map(l=>new Uint8Array(l))});if(!i.success)throw new y("Model failed to start inference","inference_error");return yield this.getResponse(e,r,i.req_id)})}createCompletionGenerator(e){return new Promise(r=>{const t=tt(a=>{this.createCompletionImpl(B(A({},e),{onData:s=>a(s)})).then(()=>a(void 0,!0)).catch(s=>a(void 0,!1,s))});r(t())})}supportInputModality(e){if(this.checkModelLoaded(),e==="image")return!!this.loadedContextInfo.has_image_input;if(e==="audio")return!!this.loadedContextInfo.has_audio_input;if(e==="video")return!!this.loadedContextInfo.has_video_input;throw new y("Unsupported modality: "+e,"unknown_error")}saveSlotState(e=0){return d(this,null,function*(){this.checkModelLoaded();const r=yield this.proxy.wllamaAction("slot_save",{_name:"slsv_req",id_slot:e});if(!r.success)throw new y(r.message||"Failed to save slot state","inference_error");return r.data})}restoreSlotState(e,r=0){return d(this,null,function*(){this.checkModelLoaded();const t=yield this.proxy.wllamaAction("slot_restore",{_name:"slrs_req",id_slot:r,data:e});if(!t.success)throw new y(t.message||"Failed to restore slot state","inference_error");return t.n_tokens})}tokenize(e){return d(this,arguments,function*(r,t={}){var a,s,o;this.checkModelLoaded();const i=yield this.proxy.wllamaAction("tokenize",{_name:"tokn_req",data_json:JSON.stringify({content:r,add_special:(a=t.addSpecial)!=null?a:!1,parse_special:(s=t.parseSpecial)!=null?s:!0,with_pieces:(o=t.withPieces)!=null?o:!1})});return JSON.parse(i.data_json).tokens})}detokenize(e){return d(this,null,function*(){this.checkModelLoaded();const r=yield this.proxy.wllamaAction("detokenize",{_name:"dtkn_req",data_json:JSON.stringify({tokens:e})});return JSON.parse(r.data_json).content})}exit(){return d(this,null,function*(){this.exitCount++;const e=this.proxy,r=this.rpcWorkers;this.proxy=null,this.rpcWorkers=[],yield e==null?void 0:e.wllamaExit();for(const t of r)yield t.wllamaExit()})}pickRpcWorkers(e,r){if(e.rpc_workers!==void 0){const t=e.rpc_workers;if(!Number.isInteger(t)||t<0||t>Ue)throw new y(`rpc_workers must be an integer from 0 to ${Ue}`,"load_error");if(e.rpc_workers>0&&!this.useMultiThread)throw new y("rpc_workers needs multi-thread, see the Cross-Origin headers in README","load_error");if(e.rpc_workers>0&&!oe(r.compat))throw new y(Se.RPC_NEEDS_ASYNC_READ,"load_error");return e.rpc_workers}return 0}autoRpcMemMax(e,r){const t=e.reduce((a,s)=>a+s.blob.size,0);if(!(t<qe.autoMinSize)){if(!oe(r.compat)){if(t>=rn.maxFileSize)throw new y(Se.RPC_NEEDS_ASYNC_READ,"load_error");return}return this.useMultiThread?qe.mainMemMax:void 0}}startRpcWorkers(e,r,t){return d(this,null,function*(){var a;if(e<=0)return;const s=16*1024*1024,o=64,i=this.useMultiThread?this.nbThreads:0,l=[];for(let f=0;f<e;f++){const g=5001+f,b=new SharedArrayBuffer(o+2*s),u=new me(B(A({},r),{noWebGPU:!0}),i,(a=this.config.suppressNativeLog)!=null?a:!1,this.logger());this.rpcWorkers.push(u),t.push(u),yield u.moduleInit([],{env:{},channels:[{port:g,sab:b,role:"server"}]}),yield u.rpcServe(g,Math.max(i,1)),l.push({port:g,sab:b,role:"client"})}return{env:{WLLAMA_RPC_SERVERS:l.map(f=>`127.0.0.1:${f.port}`).join(",")},channels:l}})}testBackendOps(){return d(this,arguments,function*(e=[]){var r;if(!this.pathConfig.default)throw new y('"default" is missing from pathConfig',"load_error");if(!(yield Ie()))throw new y("Multi-threading is required to run backend ops tests, but it is not supported in the current environment.");const t=new me(this.getWorkerResources(),0,(r=this.config.suppressNativeLog)!=null?r:!1,this.logger());try{yield t.moduleInit([]);const a=yield t.wllamaStart();if(!a.success)throw new y(`Error while calling start function, result = ${a}`);const s=yield t.wllamaAction("test_backend_ops",{_name:"tbop_req",args:["test-backend-ops",...e]});return{retcode:s.retcode,success:s.success}}finally{yield t.wllamaExit()}})}_getDebugInfo(){return d(this,null,function*(){return this.checkModelLoaded(),yield this.proxy.wllamaDebug()})}jsonDecode(e){try{return JSON.parse(e)}catch{throw this.logger().error("Failed to parse JSON:",e),new y("Failed to parse model output","inference_error")}}replaceMedia(e,r){return e.map(t=>{if(t.type==="text")return t;if(!this.mediaMarker)throw new y("Media marker is undefined","inference_error");return r.push(t.data),{type:"text",text:this.mediaMarker}})}prepareMultimodalInput(e){const r=e.messages,t=[],a=[];for(const s of r)Array.isArray(s.content)?t.push(B(A({},s),{content:this.replaceMedia(s.content,a)})):t.push(s);return{params:B(A({},e),{messages:t}),files:a}}prepareEmbeddingInput(e){const r=[],t=i=>typeof i=="object"&&i!==null&&"type"in i&&(i.type==="text"||i.type==="image"),a=i=>Array.isArray(i)&&i.length>0&&i.every(t),s=i=>{if(i.some(c=>c.type==="text"&&typeof c.text!="string"))throw new y('Text input must contain a string in "text"',"inference_error");const l=this.replaceMedia(i,r).map(c=>c.text).join("");if(l.length===0)throw new y("Input content cannot be empty","inference_error");return l};let o=e;if(a(e)?o=s(e):Array.isArray(e)&&e.length>0&&e.every(a)&&(o=e.map(s)),r.length>0&&!this.supportInputModality("image"))throw new y("Image input is not supported by the loaded model","inference_error");return{input:o,files:r}}cancelRequest(e){return d(this,null,function*(){try{yield this.proxy.wllamaAction("cancel",{_name:"cncl_req",req_id:e})}catch(r){this.logger().warn("Failed to cancel request",e,r)}})}getSpeechChunks(e,r){return Ae(this,null,function*(){const t=e,{speaker_ref:a,abortSignal:s}=t,o=Re(t,["speaker_ref","abortSignal"]);if(s!=null&&s.aborted)throw new ae;if(this.proxy!==r)throw new y("The model of this speech stream is not loaded anymore","inference_error");const i=this.seed!==void 0?{seed:this.seed}:{},l=yield new K(r.wllamaAction("tts",{_name:"tts__req",data_json:JSON.stringify(A(A({},i),o)),files:a?[new Uint8Array(a)]:[]}));if(!l.success)throw new y(l.message||"Model failed to start speech generation","inference_error");const c=l.req_id,f=()=>d(this,null,function*(){this.proxy===r&&(yield this.cancelRequest(c))}),g=()=>void f();s==null||s.addEventListener("abort",g,{once:!0});let b=!1;try{for(;;){if(s!=null&&s.aborted)throw new ae;const u=yield new K(r.wllamaAction("get_result",{_name:"gres_req",req_id:c}));if(s!=null&&s.aborted)throw new ae;if(b=!u.has_more,u.data_json){const h=this.jsonDecode(u.data_json);if(u.is_error)throw new y(h.message||"Unknown speech error","inference_error");yield{audio:u.data_raw.slice().buffer,sample_rate:h.sample_rate,final:h.final}}if(b)return}}finally{s==null||s.removeEventListener("abort",g),b||(yield new K(f()))}})}getSingleResult(e,r){return d(this,null,function*(){let t=!1;try{for(;;){const a=yield this.proxy.wllamaAction("get_result",{_name:"gres_req",req_id:e}),s=a.data_json;if(s&&s.length>0){if(a.is_error){const o=this.jsonDecode(s);throw new y(o.message||`Unknown ${r} error`,"inference_error")}return t=!0,this.jsonDecode(s)}if(!a.has_more){t=!0;break}}throw new y(`No ${r} result received`,"inference_error")}finally{t||(yield this.cancelRequest(e))}})}getResponse(e,r,t){return d(this,null,function*(){var a,s;let o=null,i=!1;try{for(;;){if((a=e.abortSignal)!=null&&a.aborted)throw new ae;const l=yield this.proxy.wllamaAction("get_result",{_name:"gres_req",req_id:t}),c=l.data_json;if(!c||c.length===0){if(l.has_more)continue;i=!0;break}if(c=="null")continue;let f=this.jsonDecode(c);if(o=f,l.is_error)throw this.logger().error("Model returned an error:",f),new y(f.message||"Unknown inference error","inference_error");if(r){Array.isArray(f)||(f=[f]);for(const g of f)(s=e.onData)==null||s.call(e,g),o=g}if(!l.has_more){i=!0;break}}}finally{i||(yield this.cancelRequest(t))}return o})}checkWasmVersion(e){return d(this,null,function*(){const r=a=>a==null?void 0:a.split("-").pop();if(r(e)===r(he))return;const t=`wasm file version (${e??"unknown"}) does not match the expected version (${he})`;if(this.config.skipVersionCheck){this.logger().warn(t);return}throw yield this.exit(),new y(`${t}. Use the wasm file from the same release, or set skipVersionCheck to ignore this error`,"version_mismatch")})}getWorkerResources(){const e={wasmPath:Pe(this.pathConfig.default),compat:!1};return(fe()?!pn():rt())&&(this.compat?(this.compat.wasm===He.wasm&&(this.logger().warn("Compatibility mode is activated, using resources from CDN. To use local resources, please refer to @wllama/wllama-compat package."),this.logger().warn("IMPORTANT: Performance will be significantly degraded in compatibility mode.")),e.wasmPath=Pe(this.compat.wasm),e.jsPath=this.compat.worker,e.compat=!0):this.logger().warn("Not using compat mode, the browser does not support JSPI or wasm relaxed SIMD: WebGPU and models over 4GB are disabled")),fe()&&!le()&&this.logger().warn('This version of Firefox does not support JSPI, WebGPU and models over 4GB are disabled. Consider updating it, or enabling "javascript.options.wasm_js_promise_integration" in "about:config".'),e}};m(Mn,"RPC_NEEDS_ASYNC_READ","The model does not fit in one wasm instance (4GB): rpc workers need a browser with JSPI, or the compat build (see setCompat)");var Ye=Mn;const At=1,Et=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function Ke(n){if(!n)return null;const e=n.split("-");if(e.length!==3||e.some(o=>!/^\s*[+-]?\d+\s*$/.test(o)))throw new Error(`not an ISO date: ${n}`);const[r,t,a]=e.map(o=>parseInt(o,10)),s=new Date(Date.UTC(2e3,t-1,a));if(s.setUTCFullYear(r),s.getUTCFullYear()!==r||s.getUTCMonth()!==t-1||s.getUTCDate()!==a||r<1||r>9999)throw new Error(`not a valid date: ${n}`);return Et[(s.getUTCDay()+6)%7]+" "+n}function J(n,e){if(n===void 0)throw new Error(`fixture has no "${e}"`);return n}function Rt(n,e){const r=J(n.mode,"mode"),t=r==="7d",a=n.waiting_card;return{v:At,mode:r,start:t?Ke(n.start_date):null,today:Ke(n.today),shifts:J(n.shifts,"shifts").map(s=>({label:s.label===void 0?null:s.label,start:J(s.start,"shifts[].start")})),posts:J(n.posts,"posts").map(s=>J(s.name,"posts[].name")),people:J(n.people,"people").map(s=>J(s.name,"people[].name")),waiting:a===void 0?null:a,command:e}}function xt(n,e){return JSON.stringify(Rt(n,e))}const $t="/tumbleweed-dev/assets/wllama-DBdA1zH0.wasm",Ve="/tumbleweed-dev/assets/pyodide-314.0.8/pyodide.mjs",Pt="/tumbleweed-dev/assets/pyodide-314.0.8/pyodide.asm.mjs",Ct="/tumbleweed-dev/assets/pyodide-314.0.8/pyodide.asm.wasm",Tt="/tumbleweed-dev/assets/pyodide-314.0.8/python_stdlib.zip",It="/tumbleweed-dev/assets/pyodide-314.0.8/pyodide-lock.json";function Y(n){return new URL(n,self.location.href).href}function Qe(n){return Y(n).replace(/[^/]*$/,"")}function Ft(){return Y($t)}function Ut(){const n=Qe(Ct);for(const[e,r]of[["pyodide.asm.mjs",Pt],["pyodide.mjs",Ve]])if(Qe(r)!==n||!Y(r).endsWith("/"+e))throw new Error(`Pyodide file ${e} is not next to pyodide.asm.wasm (${Y(r)} vs ${n})`);return{module:Y(Ve),indexURL:n,stdLibURL:Y(Tt),lockFileURL:Y(It)}}const Xe="/home/pyodide/tumbleweed_planner";`${JSON.stringify(Xe)}${JSON.stringify(Xe)}`;function qt(n){return n==null?"null":JSON.stringify(n)}const jt=4;function Lt(n){const e=Number.isFinite(n)?Math.floor(n):1;return Math.max(1,Math.min(jt,e-1))}function Ot(n){return new Worker("/tumbleweed-dev/assets/plannerWorker-CNVK8dt1.js",{type:"module",name:n==null?void 0:n.name})}const Dt=`Turn the command into forms JSON for this roster. The input is JSON with the roster, any card waiting for a reply, and the command. Output JSON only.
`,Wt=`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Forms (contract version 1.5: label guide plus contract-v1.md, contract-v1.1.md, contract-v1.2.md (the version 1.2 settings) and contract-v1.5.md)",
  "type": "object",
  "required": [
    "forms"
  ],
  "additionalProperties": false,
  "properties": {
    "forms": {
      "type": "array",
      "items": {
        "oneOf": [
          {
            "type": "object",
            "required": [
              "form",
              "who",
              "where"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "assign"
              },
              "who": {
                "type": "array",
                "items": {
                  "oneOf": [
                    {
                      "$ref": "#/$defs/ref"
                    },
                    {
                      "$ref": "#/$defs/group"
                    }
                  ]
                }
              },
              "where": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/ref"
                },
                "minItems": 1
              },
              "when": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              },
              "except": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "who"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "unassign"
              },
              "who": {
                "type": "array",
                "items": {
                  "oneOf": [
                    {
                      "$ref": "#/$defs/ref"
                    },
                    {
                      "$ref": "#/$defs/group"
                    }
                  ]
                }
              },
              "where": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/ref"
                }
              },
              "when": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              },
              "except": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "who"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "swap"
              },
              "who": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/ref"
                },
                "minItems": 2,
                "maxItems": 2
              },
              "where": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/ref"
                }
              },
              "when": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "who",
              "with"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "replace"
              },
              "who": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/ref"
                },
                "minItems": 1,
                "maxItems": 1
              },
              "with": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/ref"
                },
                "minItems": 1,
                "maxItems": 1
              },
              "where": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/ref"
                }
              },
              "when": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              },
              "except": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              }
            },
            "description": "\`with\` takes over the shifts \`who\` holds (contract-v1.md section 4)"
          },
          {
            "type": "object",
            "required": [
              "form",
              "name",
              "store_as"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "add_person"
              },
              "name": {
                "$ref": "#/$defs/ref"
              },
              "store_as": {
                "type": "string"
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "name",
              "store_as"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "ensure_person"
              },
              "name": {
                "$ref": "#/$defs/ref"
              },
              "store_as": {
                "type": "string"
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "name"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "remove_person"
              },
              "name": {
                "$ref": "#/$defs/ref"
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "name",
              "store_as"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "add_post"
              },
              "name": {
                "$ref": "#/$defs/ref"
              },
              "store_as": {
                "type": "string"
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "name"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "remove_post"
              },
              "name": {
                "$ref": "#/$defs/ref"
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "name",
              "store_as"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "rename"
              },
              "name": {
                "$ref": "#/$defs/ref"
              },
              "store_as": {
                "type": "string"
              }
            },
            "description": "a new name for a person or post already on the roster (contract-v1.5.md section 1); the planner looks the name up"
          },
          {
            "type": "object",
            "required": [
              "form",
              "who"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "cant_work"
              },
              "who": {
                "type": "array",
                "items": {
                  "oneOf": [
                    {
                      "$ref": "#/$defs/ref"
                    },
                    {
                      "$ref": "#/$defs/group"
                    }
                  ]
                }
              },
              "when": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              },
              "except": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "who"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "only_work"
              },
              "who": {
                "type": "array",
                "items": {
                  "oneOf": [
                    {
                      "$ref": "#/$defs/ref"
                    },
                    {
                      "$ref": "#/$defs/group"
                    }
                  ]
                }
              },
              "when": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              },
              "except": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              }
            },
            "description": "the times the person can work (contract-v1.md section 3)"
          },
          {
            "type": "object",
            "required": [
              "form",
              "who",
              "where"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "cant_do"
              },
              "who": {
                "type": "array",
                "items": {
                  "oneOf": [
                    {
                      "$ref": "#/$defs/ref"
                    },
                    {
                      "$ref": "#/$defs/group"
                    }
                  ]
                }
              },
              "where": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/ref"
                },
                "minItems": 1
              },
              "when": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              },
              "except": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              }
            },
            "description": "a \`when\` / \`except\` limiting the rule to part of the period is refused by the planner (scoped_post_rule, contract-v1.1.md section 1)"
          },
          {
            "type": "object",
            "required": [
              "form",
              "who",
              "where"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "only_do"
              },
              "who": {
                "type": "array",
                "items": {
                  "oneOf": [
                    {
                      "$ref": "#/$defs/ref"
                    },
                    {
                      "$ref": "#/$defs/group"
                    }
                  ]
                }
              },
              "where": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/ref"
                },
                "minItems": 1
              },
              "when": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              },
              "except": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              }
            },
            "description": "a \`when\` / \`except\` limiting the rule to part of the period is refused by the planner (scoped_post_rule, contract-v1.1.md section 1)"
          },
          {
            "type": "object",
            "required": [
              "form",
              "who"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "lift_rule"
              },
              "who": {
                "type": "array",
                "items": {
                  "oneOf": [
                    {
                      "$ref": "#/$defs/ref"
                    },
                    {
                      "$ref": "#/$defs/group"
                    }
                  ]
                }
              },
              "where": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/ref"
                }
              },
              "when": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "kind"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "query"
              },
              "kind": {
                "enum": [
                  "who_is_on",
                  "shifts_of",
                  "who_is_free",
                  "workload"
                ]
              },
              "rank": {
                "enum": [
                  "most",
                  "fewest",
                  "both",
                  "all"
                ]
              },
              "who": {
                "type": "array",
                "items": {
                  "oneOf": [
                    {
                      "$ref": "#/$defs/ref"
                    },
                    {
                      "$ref": "#/$defs/group"
                    }
                  ]
                }
              },
              "where": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/ref"
                }
              },
              "when": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              }
            },
            "description": "\`rank\` only with kind \`workload\`, and required there; \`who\` never with \`workload\` (contract-v1.5.md section 2; checked by validate.py)"
          },
          {
            "type": "object",
            "required": [
              "form",
              "said",
              "why"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "clarify"
              },
              "said": {
                "type": "string"
              },
              "why": {
                "enum": [
                  "person_or_post",
                  "remove_scope",
                  "pairing",
                  "no_referent",
                  "contradiction",
                  "time_unplaceable",
                  "which_action"
                ]
              },
              "choices": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "who": {
                "type": "array",
                "items": {
                  "oneOf": [
                    {
                      "$ref": "#/$defs/ref"
                    },
                    {
                      "$ref": "#/$defs/group"
                    }
                  ]
                }
              },
              "where": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/ref"
                }
              },
              "when": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              },
              "except": {
                "type": "array",
                "items": {
                  "$ref": "#/$defs/any_window"
                }
              }
            },
            "description": "who / where (required) / when / except only for why = pairing"
          },
          {
            "type": "object",
            "required": [
              "form",
              "said",
              "why"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "not_supported"
              },
              "said": {
                "type": "string"
              },
              "why": {
                "enum": [
                  "custom_shift",
                  "scoped_post_rule",
                  "outside_period",
                  "move",
                  "condition",
                  "other",
                  "scoped_setting"
                ],
                "description": "\`scoped_setting\`: a setting or whole-roster action for one person, post, day or part of the day (contract-v1.2.md)"
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "start"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "set_hours"
              },
              "start": {
                "$ref": "#/$defs/hours_end"
              },
              "end": {
                "$ref": "#/$defs/hours_end"
              }
            },
            "description": "contract-v1.2.md section 1: the roster's hours. Four shapes: start (and end), end only, longer, shorter; longer / shorter never with start / end"
          },
          {
            "type": "object",
            "required": [
              "form",
              "end"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "set_hours"
              },
              "end": {
                "$ref": "#/$defs/hours_end"
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "longer"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "set_hours"
              },
              "longer": {
                "$ref": "#/$defs/amount"
              }
            },
            "description": "which end moves was not said: the planner asks which_end"
          },
          {
            "type": "object",
            "required": [
              "form",
              "shorter"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "set_hours"
              },
              "shorter": {
                "$ref": "#/$defs/amount"
              }
            },
            "description": "which end moves was not said: the planner asks which_end"
          },
          {
            "type": "object",
            "required": [
              "form",
              "count"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "set_shifts"
              },
              "count": {
                "type": "integer"
              },
              "length": {
                "$ref": "#/$defs/amount"
              },
              "max_length": {
                "$ref": "#/$defs/amount"
              },
              "min_length": {
                "$ref": "#/$defs/amount"
              },
              "min_break": {
                "$ref": "#/$defs/amount"
              },
              "max_shifts_each": {
                "type": "integer"
              },
              "max_hours_each": {
                "$ref": "#/$defs/amount"
              }
            },
            "description": "contract-v1.2.md section 2: one goal for how the day is cut. A number (one or more of count .. max_hours_each; one shape per first key present), a direction (goal, by, max) or a feeling (feel, max); never two kinds in one form"
          },
          {
            "type": "object",
            "required": [
              "form",
              "length"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "set_shifts"
              },
              "length": {
                "$ref": "#/$defs/amount"
              },
              "max_length": {
                "$ref": "#/$defs/amount"
              },
              "min_length": {
                "$ref": "#/$defs/amount"
              },
              "min_break": {
                "$ref": "#/$defs/amount"
              },
              "max_shifts_each": {
                "type": "integer"
              },
              "max_hours_each": {
                "$ref": "#/$defs/amount"
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "max_length"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "set_shifts"
              },
              "max_length": {
                "$ref": "#/$defs/amount"
              },
              "min_length": {
                "$ref": "#/$defs/amount"
              },
              "min_break": {
                "$ref": "#/$defs/amount"
              },
              "max_shifts_each": {
                "type": "integer"
              },
              "max_hours_each": {
                "$ref": "#/$defs/amount"
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "min_length"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "set_shifts"
              },
              "min_length": {
                "$ref": "#/$defs/amount"
              },
              "min_break": {
                "$ref": "#/$defs/amount"
              },
              "max_shifts_each": {
                "type": "integer"
              },
              "max_hours_each": {
                "$ref": "#/$defs/amount"
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "min_break"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "set_shifts"
              },
              "min_break": {
                "$ref": "#/$defs/amount"
              },
              "max_shifts_each": {
                "type": "integer"
              },
              "max_hours_each": {
                "$ref": "#/$defs/amount"
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "max_shifts_each"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "set_shifts"
              },
              "max_shifts_each": {
                "type": "integer"
              },
              "max_hours_each": {
                "$ref": "#/$defs/amount"
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "max_hours_each"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "set_shifts"
              },
              "max_hours_each": {
                "$ref": "#/$defs/amount"
              }
            }
          },
          {
            "type": "object",
            "required": [
              "form",
              "goal"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "set_shifts"
              },
              "goal": {
                "enum": [
                  "more",
                  "fewer"
                ]
              },
              "by": {
                "type": "integer"
              },
              "max": {
                "const": true
              }
            },
            "description": "a direction: \`by\` only when a number of shifts was said, \`max\` only true"
          },
          {
            "type": "object",
            "required": [
              "form",
              "feel"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "set_shifts"
              },
              "feel": {
                "enum": [
                  "easier",
                  "harder",
                  "looser",
                  "tighter"
                ]
              },
              "max": {
                "const": true
              }
            },
            "description": "a feeling: \`max\` only true"
          },
          {
            "type": "object",
            "required": [
              "form"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "fill_roster"
              }
            },
            "description": "contract-v1.2.md section 3: the whole roster, no fields"
          },
          {
            "type": "object",
            "required": [
              "form"
            ],
            "additionalProperties": false,
            "properties": {
              "form": {
                "const": "clear_roster"
              }
            },
            "description": "contract-v1.2.md section 3: the whole roster, no fields"
          }
        ]
      }
    },
    "about_card": {
      "enum": [
        "edit",
        "new"
      ],
      "description": "only while a card waits; required then unless every form is a query"
    }
  },
  "$defs": {
    "ref": {
      "type": "object",
      "required": [
        "said"
      ],
      "additionalProperties": false,
      "properties": {
        "said": {
          "type": "string",
          "minLength": 1
        },
        "id": {
          "type": "string"
        },
        "same_as": {
          "type": "string"
        }
      },
      "not": {
        "required": [
          "id",
          "same_as"
        ]
      }
    },
    "group": {
      "type": "object",
      "required": [
        "group"
      ],
      "additionalProperties": false,
      "properties": {
        "group": {
          "const": "all"
        },
        "except": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/ref"
          }
        }
      }
    },
    "any_window": {
      "oneOf": [
        {
          "$ref": "#/$defs/window"
        },
        {
          "$ref": "#/$defs/stretch"
        }
      ],
      "description": "a window is the version 0 shape or one stretch across days, never both sets of keys"
    },
    "window": {
      "type": "object",
      "required": [
        "days",
        "shifts"
      ],
      "additionalProperties": false,
      "properties": {
        "days": {
          "oneOf": [
            {
              "const": "all"
            },
            {
              "type": "array",
              "minItems": 1,
              "items": {
                "oneOf": [
                  {
                    "enum": [
                      "sunday",
                      "monday",
                      "tuesday",
                      "wednesday",
                      "thursday",
                      "friday",
                      "saturday"
                    ]
                  },
                  {
                    "enum": [
                      "all",
                      "today",
                      "tomorrow",
                      "tonight",
                      "weekdays",
                      "weekend",
                      "day_after_tomorrow",
                      "outside"
                    ],
                    "description": "\`outside\`: a time the period does not contain; \`day_after_tomorrow\` (contract-v1.1.md sections 2 and 4)"
                  },
                  {
                    "$ref": "#/$defs/day_range"
                  }
                ]
              }
            }
          ]
        },
        "shifts": {
          "oneOf": [
            {
              "const": "all"
            },
            {
              "type": "array",
              "minItems": 1,
              "items": {
                "type": "string",
                "description": "a shift label of the roster, a start HH:MM, or all"
              }
            }
          ]
        },
        "from": {
          "oneOf": [
            {
              "type": "string",
              "pattern": "^([01][0-9]|2[0-3]):[0-5][0-9]$"
            },
            {
              "type": "null"
            }
          ]
        },
        "until": {
          "oneOf": [
            {
              "type": "string",
              "pattern": "^(([01][0-9]|2[0-3]):[0-5][0-9]|24:00)$"
            },
            {
              "type": "null"
            }
          ],
          "description": "00:00 or 24:00 is the end of the day (contract-v1.md section 6)"
        }
      },
      "description": "a version 0 window: days (single days and ranges), shifts, from, until"
    },
    "day_range": {
      "type": "object",
      "required": [
        "from",
        "to"
      ],
      "additionalProperties": false,
      "properties": {
        "from": {
          "enum": [
            "sunday",
            "monday",
            "tuesday",
            "wednesday",
            "thursday",
            "friday",
            "saturday",
            "today",
            "tomorrow"
          ]
        },
        "to": {
          "enum": [
            "sunday",
            "monday",
            "tuesday",
            "wednesday",
            "thursday",
            "friday",
            "saturday",
            "today",
            "tomorrow",
            "end"
          ]
        }
      },
      "description": "a range of days, both ends included; \`end\` is the last day of the period (contract-v1.md section 1)"
    },
    "stretch": {
      "type": "object",
      "required": [
        "start",
        "end"
      ],
      "additionalProperties": false,
      "properties": {
        "start": {
          "type": "object",
          "required": [
            "day"
          ],
          "additionalProperties": false,
          "properties": {
            "day": {
              "enum": [
                "sunday",
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday",
                "saturday",
                "today",
                "tomorrow"
              ]
            },
            "at": {
              "oneOf": [
                {
                  "type": "string",
                  "pattern": "^(([01][0-9]|2[0-3]):[0-5][0-9]|[^:]+)$"
                },
                {
                  "type": "null"
                }
              ],
              "description": "a clock time HH:MM, a shift word of the roster, or null"
            }
          }
        },
        "end": {
          "type": "object",
          "required": [
            "day"
          ],
          "additionalProperties": false,
          "properties": {
            "day": {
              "enum": [
                "sunday",
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday",
                "saturday",
                "today",
                "tomorrow",
                "end"
              ]
            },
            "at": {
              "oneOf": [
                {
                  "type": "string",
                  "pattern": "^(([01][0-9]|2[0-3]):[0-5][0-9]|[^:]+)$"
                },
                {
                  "type": "null"
                }
              ],
              "description": "a clock time HH:MM, a shift word of the roster, or null"
            }
          }
        }
      },
      "description": "one continuous stretch across days (contract-v1.md section 2)"
    },
    "clock": {
      "type": "string",
      "pattern": "^([01][0-9]|2[0-3]):[0-5][0-9]$",
      "description": "a clock time HH:MM (24-hour)"
    },
    "amount": {
      "type": "string",
      "pattern": "^(00:(0[1-9]|[1-5][0-9])|(0[1-9]|1[0-9]|2[0-3]):[0-5][0-9])$",
      "description": "an amount of time HH:MM, more than zero (two hours 02:00, half an hour 00:30)"
    },
    "hours_end": {
      "oneOf": [
        {
          "$ref": "#/$defs/clock"
        },
        {
          "type": "object",
          "required": [
            "bare"
          ],
          "additionalProperties": false,
          "properties": {
            "bare": {
              "type": "string",
              "pattern": "^(0[1-9]|1[0-2]):[0-5][0-9]$",
              "description": "a 12-hour time whose half of the day was not said (hour 01 to 12); code downstream resolves it"
            }
          }
        },
        {
          "type": "object",
          "required": [
            "earlier"
          ],
          "additionalProperties": false,
          "properties": {
            "earlier": {
              "$ref": "#/$defs/amount"
            }
          }
        },
        {
          "type": "object",
          "required": [
            "later"
          ],
          "additionalProperties": false,
          "properties": {
            "later": {
              "$ref": "#/$defs/amount"
            }
          }
        }
      ],
      "description": "start / end of set_hours: a clock time HH:MM, {\\"bare\\": HH:MM} (a 12-hour time, half of the day not said), or one move {earlier | later: amount} (contract-v1.2.md section 1)"
    }
  },
  "description": "Not expressible here and checked by validate.py: an id is unique; same_as points to an earlier id (in the order name, who, with, where). Also checked there: count, max_shifts_each and by are 1 or more."
}
`,ne={seed:42,temperature:0,maxTokens:600,contextSizes:[8192,4096]},zt=JSON.parse(Wt);function Bt(n,e){return[{role:"system",content:Dt},{role:"user",content:xt(n,e)}]}function Ze(n){return n instanceof Error?n.message:String(n)}function Gt(n,e){const r=(t,a)=>{const s=`${t} ${a.map(o=>typeof o=="string"?o:JSON.stringify(o)).join(" ")}`;e(s),n.push(s),n.length>400&&n.splice(0,n.length-400)};return{debug:(...t)=>r("debug",t),log:(...t)=>r("log",t),warn:(...t)=>{r("warn",t),console.warn("[free-text model]",...t)},error:(...t)=>{r("error",t),console.error("[free-text model]",...t)}}}function Ht(){const n=new Ot;let e=1;const r=new Map;let t;const a=new Promise((s,o)=>t={resolve:s,reject:o});return n.onmessage=s=>{const o=s.data;if(o.type==="ready")t.resolve();else if(o.type==="failed")t.reject(new Error(`planner did not start: ${o.message}`));else if(o.type==="result"){const i=r.get(o.id);if(r.delete(o.id),!i)return;o.ok?i.resolve(o.text):i.reject(new Error(`planner error: ${o.error}`))}},n.onerror=s=>{const o=new Error(`planner worker failed: ${s.message||"unknown error"}`);t.reject(o);for(const i of r.values())i.reject(o);r.clear()},n.postMessage({type:"init",urls:Ut()}),{ready:a,plan(s,o,i){const l=e++;return new Promise((c,f)=>{r.set(l,{resolve:c,reject:f}),n.postMessage({type:"plan",id:l,fixture:s,forms:o,answers:i})})},terminate(){n.terminate();const s=new Error("engine disposed");for(const o of r.values())o.reject(s);r.clear()}}}async function Jt(){const n=navigator.gpu;if(!n)return null;try{const e=await n.requestAdapter();if(!e)return null;const r=e.info??{};return[r.vendor,r.architecture,r.description].filter(Boolean).join(" ")}catch{return null}}function Yt(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&Array.isArray(n.forms)}function Kt(n){let e={phase:"idle"};const r=new Set;let t=null,a=null,s=null,o=null,i=0,l=Promise.resolve();const c=[];let f=[];const g=_=>{/model buffer size/.test(_)&&f.push(_)},b=_=>{e=_;for(const p of[...r])try{p(_)}catch(w){console.error(w)}},u=()=>{if(e.phase!=="ready"||!a||!s)throw new Error(`free-text engine is not ready (${e.phase})`);return{model:a,plan:s}};async function h(_){var v;const p=()=>_!==i,w=Ht();w.ready.catch(()=>{}),s=w;const k=new Ye({default:Ft()},{logger:Gt(c,g),allowOffline:!0,parallelDownloads:1});a=k,b({phase:"downloading",loadedBytes:0,totalBytes:null});const P=await k.modelManager.getModelOrDownload({url:new URL(n.modelUrl,self.location.href).href},{progressCallback:({loaded:E,total:q})=>{p()||b({phase:"downloading",loadedBytes:E,totalBytes:q>0?q:null})}});if(p())return;b({phase:"starting"});const T=new URLSearchParams(self.location.search).get("gpu"),D=navigator,S=((v=D.userAgentData)==null?void 0:v.mobile)??/Android|iPhone|iPad|iPod/i.test(D.userAgent??""),U=T==="0"||S&&T!=="1"?null:await Jt();let O=null,j=0;for(const E of ne.contextSizes)try{f=[],await k.loadModel(P,{n_ctx:E,n_parallel:1,kv_unified:!1,seed:ne.seed,reasoning:!1,...U!==null?{}:{n_gpu_layers:0,n_threads:Lt(navigator.hardwareConcurrency)}}),j=E;break}catch(q){O=q,console.warn(`[free-text model] could not load with context ${E}: ${Ze(q)}`),await k.exit().catch(()=>{})}if(!j)throw O??new Error("model did not load");if(await w.ready,p())return;const $=f.some(E=>!/\bCPU(_\w+)? +model buffer size/.test(E));o={backend:$?"webgpu":"wasm",...$&&U?{gpu:U}:{},multiThread:k.isMultithread(),threads:k.getNumThreads(),nCtx:j,llamaCpp:Ye.getLibllamaVersion()},b({phase:"ready"})}return Object.assign({status:()=>e,subscribe(_){return r.add(_),()=>r.delete(_)},load(){if(e.phase==="ready")return Promise.resolve();if(t)return t;const _=i;return t=h(_).catch(async p=>{if(_!==i)return;const w=Ze(p);s==null||s.terminate(),s=null,await(a==null?void 0:a.exit().catch(()=>{})),a=null,t=null,b({phase:"error",message:w})}),t},parse(_,p){let w,k;try{w=u(),k=Bt(_,p)}catch(D){return Promise.reject(D)}const P=async()=>{var $,v,E,q,L;const D=performance.now(),S=await w.model.createChatCompletion({messages:k,temperature:ne.temperature,seed:ne.seed,max_tokens:ne.maxTokens,response_format:{type:"json_schema",json_schema:{name:"forms",schema:zt,strict:!0}},cache_prompt:!0}),W=performance.now()-D,U=S.choices[0],O=(($=U==null?void 0:U.message)==null?void 0:$.content)??"";let j=null;try{const I=JSON.parse(O);j=Yt(I)?I:null}catch{j=null}return{raw:O,forms:j,ms:W,finishReason:(U==null?void 0:U.finish_reason)??null,promptTokens:(v=S.usage)==null?void 0:v.prompt_tokens,cachedTokens:(q=(E=S.usage)==null?void 0:E.prompt_tokens_details)==null?void 0:q.cached_tokens,outputTokens:(L=S.usage)==null?void 0:L.completion_tokens}},T=l.then(P,P);return l=T.catch(()=>{}),T},async plan(_,p,w){const{plan:k}=u(),P=await k.plan(JSON.stringify(_),JSON.stringify(p),qt(w));return JSON.parse(P)},async dispose(){i++,t=null,o=null,s==null||s.terminate(),s=null;const _=a;a=null,await(_==null?void 0:_.exit().catch(()=>{})),b({phase:"idle"})},info:()=>o},{nativeLog:()=>[...c]})}export{ne as MODEL_SETTINGS,Bt as chatMessages,Kt as createFreeTextEngine};
