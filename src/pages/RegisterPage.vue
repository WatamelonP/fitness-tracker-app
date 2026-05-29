<script setup>
    import {watch, ref, onBeforeUnmount} from 'vue';
    import {useGlobalStore} from '../stores/global';
    import api from '../api';
    import {Notyf} from 'notyf';
    import { useRouter } from 'vue-router';

    const router = useRouter();
    const notyf = new Notyf();

    const { user } = useGlobalStore();


    const email = ref("");
    const password = ref("");
    const confirmPassword = ref("");
    const isEnabled = ref(false);

    watch([email,password,confirmPassword],(currentValue,oldValue)=>{
        if(currentValue.every(input => input !== "")){
            isEnabled.value = true;
        }else{
            isEnabled.value = false;
        }
    })


    async function handleRegister(){
        try {
            let res = await api.post('/users/register',{
                email:email.value,
                password:password.value
            })
            if(res.data.access){
                notyf.success("Registered");
                localStorage.setItem("token", res.data.access);
                getUserDetails(res.data.access);
                email.value = ""
                password.value = ""
                confirmPassword.value = ""
                router.push({path: "/"})
            }
        } catch (error) {
            if(error.response?.status === 400){
                notyf.error(error.response.data.message);
            }else{
                notyf.error("Failed")
            }
        }
    }
</script>

<template>
     <div class="container-fluid">
		<h1 class="my-5 pt-3 text-primary text-center">
			Register Page
		</h1>
		<div class="row d-flex justify-content-center">
			<div class="col-md-5 mx-auto">
			<form v-on:submit.prevent="handleRegister">
				<div class="mb-3">
					<label for="emailInput" class="form-label">
						Email Address
					</label>
					<input type="email" placeholder="Enter your email address" class="form-control" id="emailInput" v-model="email">
				</div>
				 <div class="mb-3">
					<label for="passwordInput" class="form-label">
						Password
					</label>
					<input type="password" placeholder="Enter your password" class="form-control" id="passwordInput" v-model="password">
				</div>

				<div class="mb-3">
					<label for="cpasswordInput" class="form-label">
						Verify Password
					</label>
					<input type="password" placeholder="Verify your password" class="form-control" id="cpasswordInput" v-model="confirmPassword">
				</div>

				<div class="d-grid mt-5">
					<button type="submit" class="btn btn-primary btn-block" v-if="isEnabled">Submit</button>
					<button type="submit" class="btn btn-danger btn-block" disabled v-else>Submit</button>
				</div>
			</form>
			</div>
		</div>
	</div>
</template>